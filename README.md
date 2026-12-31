# A Little New Year Surprise — 2027

A mobile-friendly interactive New Year greeting built with React, Vite, Framer Motion and canvas-confetti.

## 1. Run locally

Install Node.js (LTS), then open this folder in a terminal:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

## 2. Personalise it

### Change the greeting name
The welcome screen has a **Personalise name** option. The recipient can edit the name in their browser. To set a fixed name yourself, change the initial state in `src/App.jsx`:

```js
const [name, setName] = useState("you");
```

Replace `"you"` with the person's name or nickname.

### Change the messages
Edit the `gifts` array near the top of `src/App.jsx`. Update each `title` and `copy` with your own words. The sample messages are placeholders—make them personal.

### Add personal photos
Create this folder if it does not exist:

```text
public/photos/
```

Add your images as `memory-1.jpg` and `memory-2.jpg`. Then replace the two `.photo-placeholder` blocks in `src/App.jsx` with:

```jsx
<img className="memory-photo" src="/photos/memory-1.jpg" alt="A favourite memory" />
<img className="memory-photo" src="/photos/memory-2.jpg" alt="Another favourite memory" />
```

Add this to `src/styles.css`:

```css
.memory-photo {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid #ffffff55;
}
```

Use photos you have permission to share. Keep filenames simple and avoid private information in image names.

### Add background music
Create `public/music/` and place a music file there named `your-song.mp3`. The app already points to `/music/your-song.mp3`.

Browsers generally block autoplay, so the recipient must tap **Music off** once to turn music on. Use a track you have rights or permission to use.

## 3. Build for production

```bash
npm run build
npm run preview
```

Vite creates the production website in `dist/`.

## 4. Deploy free on Vercel

1. Create a GitHub repository and push this project to it.
2. Sign in at https://vercel.com/ using GitHub.
3. Choose **Add New → Project** and import the repository.
4. Vercel should detect Vite automatically.
5. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
6. Click **Deploy**.
7. Share the generated `*.vercel.app` link.

If you update the project and push changes to the connected GitHub branch, Vercel will redeploy it automatically.

## 5. Before sharing

- Replace the sample messages with your own.
- Add the photos and music file.
- Test on a phone and laptop.
- Check the music toggle (autoplay is intentionally not forced).
- Make sure you are comfortable with anyone who has the link seeing the photos and message. This is a public link unless you add access protection.

## Features

- Four animated screens: welcome, gift selection, letter, final celebration.
- Three interactive gift boxes with reveal transitions.
- Confetti bursts on opening gifts and final celebration.
- Starfield, ambient glow, floating moon and rocket animation.
- Optional background music toggle.
- Responsive mobile layout and reduced-motion support.
