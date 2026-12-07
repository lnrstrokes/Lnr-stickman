# Stickreel

Turn a JSON story script and your own voice recordings into a captioned, animated vertical video (1080×1920 max, 9:16) **entirely on your phone**. No server, no account, no cost, works offline once installed.

Inspired by Styx's free "3D Stickman Video Kit". That kit needs a computer (Node, ffmpeg, a desktop render). Stickreel is a fresh phone-friendly build that borrows its ideas: the hook formula, the camera grammar (push-ins, pull-backs, whips), word-synced captions, and a stickman cast.

## What it does

- Reads a story script in JSON (see `docs/STORY-FORMAT.md`).
- Draws animated ball-head characters, 10 parallax sets, props, time-of-day lighting, a moving camera and film grain.
- Plays your uploaded (or in-app recorded) voice per scene, trims silence, syncs captions to the voice, and moves the characters' mouths with the voice loudness.
- Adds a generated music bed (5 moods) and sound effects, ducked under your voice.
- Records everything into one video file (MP4 where the phone allows it, otherwise WebM) with the phone's own recorder.

## Put it online for free (GitHub Pages), from your phone

1. Unzip `stickreel.zip` (Samsung **My Files** → long-press the zip → **Extract**).
2. Create a free account at github.com and tap **New repository**. Name it `stickreel`. Keep it **Public**. Tick **Add a README** is not needed.
3. Open the new repository in Chrome, switch Chrome to **Desktop site** (⋮ menu), tap **Add file → Upload files**.
4. Select **everything inside the unzipped folder** (index.html, sw.js, manifest.webmanifest, styles.css, `js`, `icons`, `docs`, `sample-stories`, …). Upload the *contents*, not the zip itself, and make sure `index.html` ends up at the top level of the repository.
5. Tap **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
7. After about a minute your app is live at `https://YOUR-USERNAME.github.io/stickreel/`.
8. Open that link in Chrome on the A14, tap **Install app** (or ⋮ → **Add to Home screen**). Done.

Prefer Vercel? Import the same repository at vercel.com. No settings are needed (it is a static site).

> The upload page accepts up to 100 files at a time. This project has under 40.

### Updating later
Upload the changed files with the same names, and edit `VERSION` in `sw.js` (for example `stickreel-v1.0.1`). Phones then fetch the new version the next time the app opens with internet.

## First 5 minutes

1. **Script** tab → **Load the sample story**. Read the green/amber notes: they explain in plain English what to fix.
2. **Studio** tab → press play. This is the sample without any voice. Captions use a timed estimate.
3. **Voices** tab → record each scene with the **Record** button (read the text on screen), or **Add voice files** named exactly as the script says (`hook.mp3`, `s2.mp3`, …).
4. **Studio** → **Make the video**. Keep the screen on. A 55 second story takes about 55 seconds.
5. **Save to phone** or **Share**.

## Writing scripts fast

On the Script tab, open **Write the script with Claude**, type your idea, tap **Copy the instruction**, paste into Claude, then paste Claude's JSON reply into the Script box. The instruction already contains the hook rules (one strange sentence, under 16 words, no "once upon a time") and every name the app understands.

## Voices: the honest details

- The phone's built-in text-to-speech can be heard in preview (toggle in Studio) but **cannot be recorded into the video**: browsers do not allow it. For the final video use recorded or uploaded voice files.
- Free sources for voice files: record yourself in the app; or generate files elsewhere with any free text-to-speech tool and upload them. Only use voices you have the right to use.
- One file per scene, or one long file with `audioStart` and `audioEnd` (seconds) per scene.

## Honest limits

- Recording is real time. Switching apps or letting the screen sleep freezes the video. The app asks the phone to stay awake and warns you if the screen left.
- Output format depends on the phone's browser. Chrome on recent Android usually gives MP4 (H.264). If you get WebM and an editing app refuses it, YouTube Shorts accepts it directly, or run it through a free converter.
- On a budget phone use **Lite** (540p) or **Standard** (720p). **HD** (1080p) is for stronger phones.
- Characters are stylised stickmen, not 3D. The "3D feel" comes from parallax layers, depth scaling and the moving camera.
- Facts in your stories are your responsibility. The sample is dramatised. Fact-check before posting.

## Files

```
index.html  styles.css  manifest.webmanifest  sw.js   app shell + offline cache
js/main.js          screens, storage, recording, export
js/engine.js        timeline, scenes, transitions
js/schema.js        script checking, caption chunks, word timing
js/audio.js         voice playback, music, sound effects
js/draw/            characters, backgrounds, props, camera, captions
sample-stories/     a finished sample and a blank template
docs/STORY-FORMAT.md   every field and allowed word
```

## Privacy
Everything stays on your phone. Scripts and voice files are saved in the browser's own storage. Nothing is uploaded anywhere.

MIT licence.
