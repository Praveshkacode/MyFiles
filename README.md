# My Drive Files

A React website that lists and downloads files from a public Google Drive folder.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file (copy from `.env.example`):
   ```
   VITE_FOLDER_ID=your_folder_id
   VITE_API_KEY=your_api_key
   ```

3. Run locally:
   ```
   npm run dev
   ```

4. Build for production:
   ```
   npm run build
   ```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Add environment variables:
   - `VITE_FOLDER_ID` = your folder ID
   - `VITE_API_KEY` = your API key
4. Click Deploy ✅

## Deploy to Netlify

1. Push to GitHub
2. Go to netlify.com → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables same as above
6. Deploy ✅
