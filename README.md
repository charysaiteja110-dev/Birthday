# Birthday Storybook — Customization & Deployment Guide

A dreamy, illustrated, scroll-based birthday storybook crafted with love.

## Easy Customization (`js/story-config.js`)

Open `js/story-config.js` to edit everything in one place:

- **Names**: Change `sisterNameHero` (`"AKKA"`) and `sisterNickname` (`"Piggyy"`).
- **Photos & Captions**:
  1. Drop your own `.jpg` / `.png` photos into `assets/photos/`.
  2. Update the `image` paths and `caption` / `date` text inside `chapter3.memories` and `chapter3.filmStrip`.
- **Memory Timeline**: Edit or add milestones in `chapter3.timeline`.
- **Heartfelt Letter**: Edit `chapter4.letterGreeting`, `chapter4.letterBody`, `chapter4.letterClosing`, and `chapter4.letterSignoff`.
- **Make a Wish Message**: Edit `chapter5.revealedTitle` and `chapter5.revealedMessage`.
- **Sticky Notes (Reasons)**: Edit or add new objects in `chapter6.reasons`.
- **Secret Gift Message**: Edit `chapter7.secretGiftTitle` and `chapter7.secretGiftMessage`.
- **Background Music**:
  - By default, a soft built-in Web Audio music-box melody plays when the visitor clicks **"Open Your Surprise ✨"**.
  - To use your own song, place an `.mp3` file in `assets/audio/` and set `music.customAudioSrc` to `"assets/audio/your-song.mp3"`.

## Deploying to Vercel or Netlify

This site uses pure static HTML, CSS, and ES Modules with zero build step required:

- **Vercel**: Import the repository and click **Deploy** (Framework Preset: *Other*, Output Directory: `.`).
- **Netlify**: Drag and drop the project folder into Netlify Drop, or connect the repo with no build command and publish directory `.`.

