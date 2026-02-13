# The Recursive Grid

A fun little puzzle game built with Next.js and React. Click boxes to increment numbers and watch the ripple effects cascade through the grid. The catch? Certain numbers trigger chain reactions that affect neighboring boxes. Get a box to 15 and it locks up—no more changes allowed.

## How to Play

It's simple: click a box to add 1 to its number. But here's where it gets interesting:

- **Hit a multiple of 3?** The box to the right drops by 1
- **Hit a multiple of 5?** The box below jumps up by 2
- **Reach 15 or higher?** That box turns red and locks—can't click it anymore, and other boxes can't change it either

The grid is 3x3, so you've got 9 boxes to work with. No crashes at the edges—if there's no neighbor, the ripple just doesn't happen.

### What You'll See

- **Even numbers**: Light gray background
- **Odd numbers**: Navy blue with white text
- **Locked boxes (15+)**: Red background, can't interact with them

## Getting Started

Want to run it locally? Pretty straightforward:

```bash
git clone https://github.com/YOUR_USERNAME/recursive-grid.git
cd recursive-grid
npm install
npm run dev
```

Then head to `http://localhost:3000` and start clicking.

## What's Inside

Built with:
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **CSS Modules + Tailwind** - Styling (no fancy UI libraries)

The code is clean and straightforward. Main logic lives in `app/page.tsx`, styling in `app/grid.module.css`.

## Deploying to Vercel

This is a Next.js app, so Vercel is the natural choice. Two ways to do it:

**Easy way**: Push to GitHub, then connect your repo to Vercel. It'll auto-deploy on every push.

**Manual way**: 
```bash
npm install -g vercel
vercel
```

Either way, you'll have a live URL in minutes.

## How It Works Under the Hood

The grid state is just React hooks. Each box has a value and a locked flag. When you click:

1. Value goes up by 1
2. Check if it's divisible by 3 → ripple right
3. Check if it's divisible by 5 → ripple down
4. If anything hits 15+, lock it
5. Re-render

The tricky part is handling the edges—if you're in the last column, there's no right neighbor to ripple to. Same with the bottom row. The code handles all that without breaking.

## Why This Works

- No external UI libraries, just CSS and Tailwind
- TypeScript catches bugs before they happen
- Edge cases are handled properly
- Responsive design works on any screen size
- Clean commit history if you want to see how it was built
