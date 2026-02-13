# The Recursive Grid

An interactive 3x3 grid application built with Next.js and React, featuring dynamic number increments with ripple effects and locked states.

## Features

- **3x3 Interactive Grid**: 9 clickable boxes, each starting at 0
- **Visual States**:
  - Even numbers: Light gray background (#e0e0e0)
  - Odd numbers: Navy blue background (#1a237e) with white text
  - Locked (≥15): Red background, non-clickable
- **Ripple Logic**:
  - Rule A: When a box reaches a number divisible by 3, decrement the right neighbor (if exists)
  - Rule B: When a box reaches a number divisible by 5, increment the box below by 2 (if exists)
- **Locked State**: Boxes reaching 15+ become red and locked, preventing further interaction

## Tech Stack

- **Framework**: Next.js 16.1.6
- **UI Library**: React 19.2.3
- **Styling**: CSS Modules + Tailwind CSS
- **Language**: TypeScript

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd recursive-grid
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Using Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push your code to a public GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

Vercel will automatically detect Next.js and configure the build settings.

## Project Structure

```
app/
├── page.tsx          # Main grid component with logic
├── layout.tsx        # Root layout
├── globals.css       # Global styles
├── grid.module.css   # Grid-specific styles
└── favicon.ico
```

## How It Works

### Grid Logic

1. **Click Interaction**: Clicking any unlocked box increments its value by 1
2. **Rule A (Divisible by 3)**: 
   - Triggers when box value becomes 3, 6, 9, 12, etc.
   - Decrements the right neighbor by 1 (if not in last column and not locked)
3. **Rule B (Divisible by 5)**:
   - Triggers when box value becomes 5, 10, 15, etc.
   - Increments the box below by 2 (if not in bottom row and not locked)
4. **Locked State**:
   - Any box reaching value ≥ 15 becomes locked (red background)
   - Locked boxes cannot be clicked
   - Locked boxes cannot be modified by ripple effects

### Grid Layout

```
[0] [1] [2]
[3] [4] [5]
[6] [7] [8]
```

## Styling Details

- **Box Styling**: 4px rounded corners, 2px black shadow
- **Hover Effect**: Slight lift animation on hover
- **Click Effect**: Press-down animation on click
- **Responsive**: Centered on screen with max-width constraint

## Code Quality

- TypeScript for type safety
- ESLint configuration for code consistency
- No external UI libraries (pure CSS + Tailwind)
- Clean component structure

## Submission Checklist

- [x] GitHub repository with clean commit history
- [x] Live deployment on Vercel
- [x] All logic implemented without crashes at grid edges
- [x] Proper styling with CSS Modules
- [x] TypeScript for type safety
- [x] Responsive design

## License

MIT
