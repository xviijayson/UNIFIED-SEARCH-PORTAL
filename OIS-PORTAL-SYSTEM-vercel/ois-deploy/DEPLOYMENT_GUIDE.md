# Deployment Guide for OIS Portal System

## Prerequisites
- Node.js and npm installed
- A Vercel account (free at vercel.com)
- Your Firebase credentials ready

## Step-by-Step Deployment

### Step 1: Install Vercel CLI
Open PowerShell or Command Prompt and run:
```
npm install -g vercel
```
Wait for installation to complete.

### Step 2: Verify Your Project is Ready
Navigate to your project folder:
```
cd "c:\Users\Information_Officer\Desktop\CONG G SYSTEM\OIS-PORTAL-SYSTEM-main"
```

### Step 3: Build the Project Locally (Optional - to test)
```
npm run build
```
You should see a "dist" folder created with all your files.

### Step 4: Login to Vercel
Run this command:
```
vercel login
```
- Select your preferred login method (GitHub, GitLab, Bitbucket, or Email)
- Follow the browser prompts to authenticate

### Step 5: Deploy to Vercel
Run:
```
vercel
```

You'll be asked several questions:
- **"Set up and deploy?"** → Type: `y` (yes)
- **"Which scope?"** → Select your account
- **"Link to existing project?"** → Type: `n` (no) for first time
- **"Project name?"** → Press Enter to accept suggested name
- **"Directory containing code?"** → Press Enter (.)
- **"Want to override settings?"** → Type: `n` (no)

Wait for deployment to complete. You'll get a live URL like `https://your-project.vercel.app`

### Step 6: Add Firebase Environment Variables
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your deployed project
3. Go to **Settings** → **Environment Variables**
4. Add these variables (get values from your Firebase Console):
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_STORAGE_BUCKET`
   - `FIREBASE_MESSAGING_SENDER_ID`
   - `FIREBASE_APP_ID`

### Step 7: Redeploy with Environment Variables
Run again:
```
vercel
```
Select your existing project when prompted.

## Getting Firebase Credentials
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click ⚙️ (Settings) → Project Settings
4. Under "Your apps", find your web app
5. Copy the config object - those are your environment variables

## Your Live URLs
- Main: `https://your-project.vercel.app`
- Admin Dashboard: `https://your-project.vercel.app/admin`
- User Dashboard: `https://your-project.vercel.app/dashboard`
- Search: `https://your-project.vercel.app/search`

## Troubleshooting

**"vercel: command not found"**
→ Restart PowerShell/Command Prompt after npm install

**"Build failed"**
→ Run `npm run build` locally to see errors

**"Blank page or 404 errors"**
→ Check that dist folder was created with your files

**"Firebase not working"**
→ Verify environment variables are set in Vercel dashboard

## Future Deployments
After first deployment, just run:
```
vercel --prod
```
No need to answer questions again - it remembers your settings.

## Questions?
Check the Vercel docs: https://vercel.com/docs
