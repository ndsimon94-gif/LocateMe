# Re-subtitling a film whose English is burned in

Used on 27 December 2026 for Yeyemoolu, Kurunmi, Hayna and the Ghoul and The Fairies of the Apuan Alps.

1. `ts2json.py src/data/transcripts/<x>.ts old.json` – the current subtitles.
2. `timing.py film.mp4 old.json old_t.json` – finds when each old subtitle is really on screen.
3. Write `new.json` (same lines, new English), then `events.py old_t.json new.json ev.json`
   (or `chunk_ev.py new.json ev.json 740 36` to split long subtitles into two-line pieces).
4. `resub.py old.json ev.json <workdir>` – one transparent PNG per subtitle, each with an opaque
   box that covers the old subtitle. Settings by environment: `SUB_WEIGHT` (Regular/Medium),
   `SUB_WRAP`, `SUB_OLDWRAPS` (the old wrap width range), `SUB_ONLY_CHANGED=1`, and for films with
   paged subtitles `SUB_FIXED=x0,y0,x1,y1 SUB_SIZE SUB_LINE`.
5. `burn.sh film.mp4 <workdir>/list.txt out.mp4 "comment"` – overlays and re-encodes; audio copied.
6. `write_ts.py src/data/transcripts/<x>.ts ev.json "header"` – the transcript to match.

| Film | Settings |
|---|---|
| Yeyemoolu | Regular, wrap 818, old wraps 815–821, every line redrawn |
| Kurunmi, Fairies | Medium, wrap 687, old wraps 674–700, changed lines only |
| Hayna | fixed box 570,922,1350,1050, size 36, line 46, wrap 740, chunked |
