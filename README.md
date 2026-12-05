# Pink Dream — Birthday Surprise

A responsive Vietnamese birthday microsite with a password door, a photo bouquet, a dedicated birthday video scene, an interactive birthday cake, a couple-memory room, and an animated final pink love letter.

## Personalize your couple photos

1. Put 5 photos of the two of you in `assets/images/bouquet-photos/` named `photo-01.jpg` ... `photo-05.jpg`.
2. Open `js/config.js`. Update `bouquetPhotos`: each item has `src`, `date`, and `caption`. Enter a meaningful date and a short caption.
3. Edit `password`, `boyfriendName`, `birthdayWish`, `letter`, and `music` in the same file.
4. Add your own licensed MP3 as `assets/music/your-love-song.mp3` or update `music` to its relative path.
5. The birthday video is embedded from YouTube (unlisted). The video appears immediately after the bouquet. Background music pauses while the video plays and resumes when it ends if it was playing before. The button to continue to the birthday cake is enabled only after the video finishes.

The recipient never uploads or selects images. The 5 bouquet photos are arranged as flower heads; tapping one opens a large photo with its date and caption. The cake's button simulates blowing out the candle flames; the wish field is optional and stays in the current browser session. The letter is revealed with an envelope-opening and unfolding animation.

## Run locally

Open `index.html` in a modern browser. For best results, use a simple local server (for example VS Code Live Server) so local assets load consistently.

## Publish

Upload the folder contents to a GitHub repository and enable GitHub Pages from Settings → Pages. Generate a QR code only after the published Pages URL is available.

## Notes

- The password gate is a playful front-end interaction, not secure authentication.
- The source package includes image slots, not your personal photos. Add the 9 real photos and their dates before publishing.
- The music file is not included; add a song you have permission to use.


## Add your birthday video

The video is hosted on YouTube as Unlisted with Allow embedding enabled. The YouTube player appears in the video scene. The next-surprise button stays hidden until the video finishes; it then opens the birthday-cake candle-blowing scene. The YouTube video ID is configured in `js/app.js` as `V_l4Xk0sfSE`.


## Updated final flow (fixed)

The experience now follows a one-way story: Door → Photo Bouquet → Birthday Video → Birthday Cake → Final Pink Letter. The “Thế giới nhỏ của chúng mình” memory-room scene and its code have been removed. The video now leads directly to the cake. After a required wish is entered and the candles are blown out, the final-letter button appears. The letter is the ending and no longer links back to the beginning.

The wish is stored in the browser's local storage on that device only. This static GitHub Pages project does not connect to a remote database.
