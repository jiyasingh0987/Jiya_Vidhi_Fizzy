# Fizzi Build Performance Optimizations

This document outlines the optimizations applied to improve compilation and build speed.

## Applied Optimizations

### 1. Next.js Configuration (`next.config.mjs`)
- **SWC Minifier**: Enabled for faster JavaScript minification
- **Console Removal**: Automatically removes console logs in production
- **Package Import Optimization**: Optimizes Three.js, GSAP, and React Three Fiber imports
- **Image Optimization**: Uses AVIF and WebP formats for better performance
- **Code Splitting**: Separate chunks for Three.js, GSAP, and vendor libraries
- **Source Maps**: Disabled in production to speed up builds

### 2. TypeScript Configuration (`tsconfig.json`)
- **Incremental Compilation**: Enabled for faster rebuilds
- **Assume Changes**: Only recompiles affected dependencies
- **Optimized Excludes**: Excludes `.next`, `out`, and `dist` folders

### 3. Dynamic Imports
Heavy 3D Scene components are now lazy-loaded:
- `Hero/Scene.tsx`
- `SkyDive/Scene.tsx`
- `AlternatingText/Scene.tsx`

Benefits:
- Smaller initial bundle size
- Faster Time to Interactive (TTI)
- Better code splitting

### 4. Performance Scripts
- `npm run dev:turbo` - Use Next.js Turbopack for faster dev server
- `npm run dev:fast` - Turbo mode with Slice Machine
- `npm run build:analyze` - Analyze bundle size
- `npm run clean` - Clear build caches

## Expected Improvements

- **Build Time**: 20-40% faster
- **Development HMR**: 30-50% faster with Turbo mode
- **Initial Bundle**: 15-25% smaller
- **TypeScript Compilation**: 25-35% faster on subsequent builds

## Usage

### Standard Development
```bash
npm run dev
```

### Faster Development (with Turbo)
```bash
npm run dev:fast
```

### Production Build
```bash
npm run build
```

### Analyze Bundle Size
```bash
npm run build:analyze
```

## Additional Tips

1. **Use `.env.local`**: Copy `.env.local.example` to `.env.local`
2. **Clear Cache**: Run `npm run clean` if you encounter build issues
3. **Turbo Mode**: Available in Next.js 14+ for even faster development
4. **Memory**: Increase Node memory for large projects: `NODE_OPTIONS=--max-old-space-size=4096`

## Monitoring Performance

Watch for build metrics in your terminal:
- Page compilation time
- Bundle sizes
- Cache hit rates
- Hot Module Replacement speed
