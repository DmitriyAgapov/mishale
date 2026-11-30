#!/usr/bin/env bash
# Прогрев кеша картинок после выкладки. Запускается на сервере из deploy.sh в фоне:
# обходит страницы из sitemap.xml и запрашивает картинки оптимизатора Next.js (/_next/image)
# в форматах и ширинах, которые реально берут телефоны и компьютеры. Первый запрос картинки
# пережимает её в AVIF (на одном ядре — секунды), поэтому делаем это до посетителей, по одной.
# Ширины 2048 и 3840 (большие экраны с плотными пикселями) и 96/128 (дешёвые) не греем.
# Ручной запуск на сервере: bash /srv/mishale/current/scripts/warm-images.sh
set -uo pipefail

BASE="${1:-http://127.0.0.1:3000}"
WIDTHS='^(256|384|640|750|828|1080|1200|1920)$'

pages=$(curl -fsS "$BASE/sitemap.xml" | grep -o '<loc>[^<]*' | sed -E 's#<loc>https?://[^/]+##')
# Главная первой: её первый экран важнее всего
pages=$(printf '/\n%s\n' "$pages" | awk '!seen[$0]++')

urls=$(for p in $pages; do
  curl -fsS "$BASE$p" | grep -o '/_next/image?url=[^" ,]*' | sed 's/&amp;/\&/g'
done | awk '!seen[$0]++' | while read -r u; do
  w=$(printf '%s' "$u" | sed -nE 's/.*[?&]w=([0-9]+).*/\1/p')
  [[ "$w" =~ $WIDTHS ]] && printf '%s\n' "$u"
done)

total=$(printf '%s\n' "$urls" | grep -c . || true)
start=$(date +%s)
miss=0
while read -r u; do
  [ -z "$u" ] && continue
  # Браузеры присылают Accept с avif — в кеше лежит вариант на каждый формат, греем AVIF
  c=$(curl -s -o /dev/null -H 'Accept: image/avif,image/webp,*/*' -D - "$BASE$u" | grep -i '^x-nextjs-cache:' | tr -d '\r' | awk '{print $2}')
  [ "$c" = "MISS" ] && miss=$((miss + 1))
done <<< "$urls"
echo "Прогрев картинок: $total адресов, пережато $miss, $(( $(date +%s) - start )) с"
