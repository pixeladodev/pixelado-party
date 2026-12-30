#!/bin/bash
# bake.sh BLANKS SCREENS OUT: the consoles of the site's lineup with the app on their screens
set -e; C=$1; V=$2; O=$3; T=$(mktemp -d)
q(){ cwebp -quiet -lossless -z 9 "$1" -o "$2"; }
dual(){ ffmpeg -v error -y -i "$C/$1-blank.png" -i "$V/dual_ready4.png" -filter_complex "[1]split[a][b];[a]crop=640:480:0:0,scale=${2}:${3}:flags=lanczos[t];[b]crop=640:480:0:480,scale=${2}:${3}:flags=lanczos[u];[0][t]overlay=${4}:${5}[x];[x][u]overlay=${4}:${6}" -frames:v 1 $T/$1.png; q $T/$1.png "$O/$1.webp"; }
one(){ ffmpeg -v error -y -i "$C/$1-blank.png" -i "$V/$2" -filter_complex "[1]scale=${3}:${4}:flags=lanczos[t];[0][t]overlay=${5}:${6}" -frames:v 1 $T/$1.png; q $T/$1.png "$O/$1.webp"; }
dual rg-ds-plus-pink 512 384 188 28 512 & dual rg-ds-cyan 432 324 200 52 500 & one rg34xxsp s720_ready4.png 408 272 24 72 & one rg40xxh s640_ready4.png 432 324 192 52 & wait
