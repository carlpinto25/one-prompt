# One Prompt, One Shot

One Prompt, One Shot is a fast-paced AI side quest designed to test participants' ability to recreate a visual design using a single, detailed prompt.

## Overview

Participants must:
- Analyze an input image provided by organizers.
- Write one prompt (150–200 words) to recreate the image.
- Submit the prompt only once.
- Face a 10-minute time constraint.

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Theming**: HackToFuture Comic Style

## Getting Started

Follow these steps to set up the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/Ashwil-Colaco/one-prompt-one-shot.git
cd one-prompt-one-shot
```

### 2. Install Dependencies
Make sure you have [Node.js](https://nodejs.org/) installed.
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app`: Next.js App Router components and pages.
- `src/components`: Reusable UI components (Timer, PromptEditor, ImagePreview, Registration).
- `src/lib`: Utility functions.

## Important Note on WSL

If you are running this project inside **WSL (Windows Subsystem for Linux)**, you may need to ensure that the `next` binary has execution permissions after installing dependencies:

```bash
chmod -R +x node_modules/.bin
```

## Features

- **Registration Page**: Collects participant and team names before starting.
- **Backend Logging**: Server Actions log participant data directly to the server terminal.
- **Dynamic Timer**: 10-minute countdown with visual alerts.
- **Word Counter**: Strict 150-200 word validation for the prompt.
- **Themed UI**: Professional comic-style aesthetic with halftone textures and custom animations.
# one-prompt
