#!/usr/bin/env bash
# Make web-sized copies of the original films for the website.
#
#   bash scripts/films/encode.sh <originals-folder> <output-folder>
#
# Output: one <slug>.mp4 per film, H.264 1080p (high profile, yuv420p) at
# about 3.5 Mbps with a 5 Mbps cap, AAC 160 kbps stereo, and the index at the
# front of the file ("faststart") so playback begins before the download ends.
# Files that already meet that are copied without re-encoding. Upload the
# output folder to the films bucket and point NEXT_PUBLIC_MEDIA_BASE at it.
set -euo pipefail
src=${1:?originals folder}; out=${2:?output folder}
mkdir -p "$out"

# original file name → site slug (see src/data/stories.ts)
films=(
  "kjsri-rama.mp4:rama-and-the-squirrel"
  "kjsri-makara.mp4:the-meaning-of-makara-sankranti"
  "honza-faust.mp4:the-legend-of-fausts-house"
  "heart-of-the-world.mp4:the-heart-of-the-world"
  "day-earth-remembered.mp4:the-day-the-earth-remembered"
  "seed-mountains-memory.mp4:the-seed-that-carried-the-mountains-memory"
  "mountains-unseen-door.mp4:the-mountains-unseen-door"
  "catherine-inkwano.mp4:inkwano"
  "catherine-urujangu.m4v:urujangu-the-wild-mouse"
  "elizabeth-three-wives.mp4:the-three-wives-who-sang-a-man-back-to-life"
  "henry-hare.mp4:the-hare-who-took-off-his-skin"
  "luva-ghost.mp4:the-wife-who-fought-a-ghost"
  "musamoni-widow.mp4:the-widow-who-could-not-say-his-name"
  "paolo-world-cruel.mp4:the-world-is-cruel"
  "stanley-lion.mp4:the-lion-who-pounded-bark-cloth"
  "ademola.mp4:yeyemoolu-the-queen-who-became-a-well"
  "hayna.mp4:hayna-and-the-ghoul"
  "kurunmi.mp4:kurunmi-the-warlord-who-would-not-bend"
  "fairies.mp4:the-fairies-of-the-apuan-alps"
  "tunda.mp4:la-tunda"
  "mona.mp4:la-mona-del-tigre"
  "kukufia.mp4:the-tale-of-kukufia"
  "chicken.mp4:the-chicken-and-the-swamphen"
  "bird.mp4:the-man-who-became-a-bird"
  "cape.mp4:the-cape-of-tears"
  "cassowary.mp4:the-cassowary-and-the-dog"
  "shepherd.mp4:the-shepherd-and-bazhuk"
  "moon.mp4:when-the-moon-was-born"
  "mango.mp4:the-mango-and-the-giant"
  "labuyu.mp4:after-labuyu"
  "silver.mp4:the-silver-belt"
  "corn.mp4:the-first-corn"
  "ani.mp4:the-smooth-billed-ani"
  "crocodile.mp4:children-of-the-crocodile"
  "smoke.mp4:where-the-smoke-rose"
  "palm.mp4:the-sweetness-of-the-palm"
  "canoe.mp4:a-canoe-from-the-forest"
  "levator.mp4:levator-the-river-dragon"
  "stone.mp4:the-shepherds-of-stone"
  "mulongo.mp4:mulongo-and-the-ogre"
  "wax.mp4:children-of-wax"
  "forest.mp4:when-the-forest-fed-us"
  "language.mp4:a-language-is-a-people"
  "reef.mp4:the-reef-that-carried-him-home"
  "piipiiana.mp4:piipiiana-and-the-two-giants"
  "prayers.mp4:prayers-before-the-boats"
  "fortune.mp4:three-lessons-in-fortune"
  "anansi.mp4:anansi-and-wisdom"
  "honeyguide.mp4:the-honeyguides-revenge"
  "crow.mp4:why-the-crow-is-black"
  "tree.mp4:the-tree-tied-to-the-sky"
  "mill.mp4:the-mill-at-noon-summit"
  "springs.mp4:the-hot-springs-of-tuttaa"
  "doe.mp4:how-the-doe-lost-her-antlers"
  "conch.mp4:the-voice-of-the-conch"
  "together.mp4:the-strength-of-working-together"
  "old.mp4:until-we-grow-old"
  "rice.mp4:the-riddle-of-the-rice-fields"
  "hippo.mp4:why-hippos-have-no-hair"
  "hen.mp4:hen-and-eagle"
  "nozibele.mp4:nozibele-and-the-three-hairs"
  "monster.mp4:the-monster-and-the-basket-of-stones"
  "fox.mp4:the-fox-who-came-before-dawn"
  "asante.mp4:the-living-culture-of-asante"
  "river.mp4:the-voice-of-the-great-river"
  "taste.mp4:the-taste-of-home"
  "village.mp4:a-village-of-three-worlds"
  "yiddish.mp4:a-small-world-in-yiddish"
  "welsh.mp4:finding-my-welsh-again"
  "humor.mp4:the-humor-of-a-mother-tongue"
  "script.mp4:so-that-our-script-may-live"
  "patois.mp4:when-words-become-pictures"
  "return.mp4:the-language-i-return-to"
  "madagascar.mp4:a-voice-for-madagascar"
  "snow.mp4:a-language-carried-through-snow"
  "water.mp4:two-words-for-water"
  "shanghai.mp4:the-words-we-heard-at-home"
  "house.mp4:the-house-of-belonging"
  "gaelic.mp4:giving-gaelic-a-future"
  "dutch.mp4:seeing-home-from-far-away"
  "cameron.mp4:a-life-in-the-cameron-highlands"
  "horseman.mp4:a-horsemans-childhood"
  "mulan.mp4:mulan-in-the-storytellers-words"
  "patima.mp4:patima-and-the-fox"
  "owl.mp4:the-owl-who-flew-low"
  "garden.mp4:the-garden-that-raised-us"
  "wallaby.mp4:why-the-wallaby-leaps"
  "nutmeg.mp4:the-harvest-of-nutmeg"
  "bargains.mp4:lanangmates-curious-bargains"
  "peace.mp4:when-the-elders-made-peace"
  "viparo.mp4:a-language-without-barriers"
  "butter.mp4:the-butter-in-the-middle"
  "mother.mp4:a-mothers-love"
  "collector.mp4:the-boy-who-collected-languages"
  "builder.mp4:the-man-who-built-with-his-hands"
  "joke.mp4:the-joke-in-the-shop"
  "swam.mp4:the-mother-who-swam-away"
  "butterfly.mp4:the-butterfly-lovers"
  "whale.mp4:the-whale-around-efate"
  "stone.mp4:the-stone-that-grew-to-the-sky"
  "promise.mp4:the-promise-to-help-my-children"
  "pigeon.mp4:the-pigeon-the-rat-and-the-turtle"
  "fatik.mp4:fatik-and-the-speaking-bones"
  "doors.mp4:the-languages-that-open-doors"
  "ife.mp4:ile-ife-where-memory-becomes-art"
  "voice.mp4:finding-my-voice-again"
)

for pair in "${films[@]}"; do
  in="$src/${pair%%:*}"; slug="${pair##*:}"; dest="$out/$slug.mp4"
  [[ -s "$dest" ]] && { echo "skip $slug (exists)"; continue; }
  [[ -f "$in" ]] || { echo "missing $in" >&2; continue; }
  vbr=$(ffprobe -v error -select_streams v:0 -show_entries stream=bit_rate -of csv=p=0 "$in" || echo 0)
  height=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$in")
  codec=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$in")
  if [[ "$codec" == h264 && "${vbr:-0}" =~ ^[0-9]+$ && "$vbr" -gt 0 && "$vbr" -le 4000000 && "$height" -le 1080 ]]; then
    echo "copy $slug"
    ffmpeg -nostdin -loglevel error -y -i "$in" -map 0:v:0 -map 0:a:0 -c copy -movflags +faststart "$dest.part.mp4"
  else
    echo "encode $slug"
    ffmpeg -nostdin -loglevel error -y -i "$in" -map 0:v:0 -map 0:a:0 \
      -vf "scale=-2:'min(1080,ih)'" -c:v libx264 -preset faster -crf 22 -maxrate 5M -bufsize 10M \
      -profile:v high -pix_fmt yuv420p -c:a aac -b:a 160k -ac 2 -movflags +faststart "$dest.part.mp4"
  fi
  mv "$dest.part.mp4" "$dest"
done
ls -la "$out"
