# 🥤 Fizzi - Interactive 3D Soda Landing Page

A stunning, interactive 3D landing page for Fizzi soda featuring immersive 3D animations, scroll-triggered effects, and dynamic content management. Built with cutting-edge web technologies including Next.js 14, React Three Fiber, GSAP, and Prismic CMS.

---

## ✨ Features

- **3D Interactive Soda Cans** - Photorealistic 3D soda cans rendered with React Three Fiber and Three.js
- **Immersive Scroll Animations** - Smooth GSAP-powered scroll-triggered animations and transitions
- **Prismic CMS Integration** - Headless CMS for dynamic content management with Slice Machine
- **Multiple Interactive Slices**:
  - Hero section with animated bubbles
  - SkyDive scene with 3D environment
  - Carousel with wavy circles
  - Alternating text animations
  - Big text displays
- **Checkout Flow** - Complete checkout page implementation
- **HDR Lighting** - Realistic lighting with HDR environment maps
- **Responsive Design** - Optimized for desktop and mobile devices
- **TypeScript** - Full type safety throughout the project
- **Custom Fonts** - Brand-specific typography

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Graphics**: React Three Fiber, Three.js, @react-three/drei
- **Animation**: GSAP 3.12 with @gsap/react
- **CMS**: Prismic with Slice Machine
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Development Tools**: ESLint, Prettier, Concurrently

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Prismic account (for CMS functionality)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Jiya_Vidhi_Fizzy
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Prismic**
   - Create a Prismic repository at [prismic.io](https://prismic.io)
   - Update `slicemachine.config.json` with your repository name
   - Run the content setup script:
   ```bash
   npm run set-up-content
   ```

---

## 🧪 Development

### Run Development Server

Start both Next.js and Slice Machine simultaneously:

```bash
npm run dev
```

Or run them separately:

```bash
# Next.js dev server only
npm run next:dev

# Slice Machine only
npm run slicemachine
```

Open your browser at:
```
http://localhost:3000
```

### Slice Machine

Access the Slice Machine interface at:
```
http://localhost:9999
```

---

## 🧱 Build for Production

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
Jiya_Vidhi_Fizzy/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── [uid]/              # Dynamic pages
│   │   ├── checkout/           # Checkout page
│   │   ├── api/                # API routes
│   │   └── slice-simulator/    # Slice development
│   ├── components/             # Reusable components
│   │   ├── Bounded.tsx         # Layout wrapper
│   │   ├── Button.tsx          # Button component
│   │   ├── CircleText.tsx      # Circular text effect
│   │   ├── FizziLogo.tsx       # Logo component
│   │   ├── FloatingCan.tsx     # 3D floating can
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Header.tsx          # Header component
│   │   ├── SodaCan.tsx         # 3D soda can model
│   │   ├── TextSplitter.tsx    # Text animation helper
│   │   └── ViewCanvas.tsx      # 3D canvas wrapper
│   ├── slices/                 # Prismic slices
│   │   ├── Hero/               # Hero section with 3D
│   │   ├── SkyDive/            # SkyDive 3D scene
│   │   ├── Carousel/           # Product carousel
│   │   ├── AlternatingText/    # Text animations
│   │   └── BigText/            # Large text display
│   ├── hooks/                  # Custom React hooks
│   │   ├── useMediaQuery.ts    # Responsive breakpoints
│   │   └── useStore.ts         # Zustand store
│   └── prismicio.ts            # Prismic client config
├── public/
│   ├── fonts/                  # Custom fonts
│   ├── hdr/                    # HDR environment maps
│   └── labels/                 # Soda can labels
├── customtypes/                # Prismic custom types
├── next.config.mjs             # Next.js configuration
├── tailwind.config.js          # Tailwind CSS config
└── tsconfig.json               # TypeScript config
```

---

## 🎨 Available Slices

- **Hero** - Main hero section with 3D bubbles and floating can
- **SkyDive** - Immersive 3D skydiving scene
- **Carousel** - Interactive product carousel with wavy animations
- **AlternatingText** - Animated alternating text sections
- **BigText** - Large impactful text displays

---

## 🌍 Deployment

Deploy to **Vercel** (recommended):

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

The project is optimized for Vercel's Next.js hosting with zero configuration needed.

---

## 📝 Scripts

- `npm run dev` - Start development server with Slice Machine
- `npm run next:dev` - Start Next.js dev server only
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run slicemachine` - Start Slice Machine
- `npm run format` - Format code with Prettier
- `npm run set-up-content` - Initialize Prismic content

---

## 📄 License

Apache-2.0

---

## 👥 Author

Prismic

---

## 🙏 Acknowledgments

Built with Prismic's Slice Machine for modular content management and React Three Fiber for stunning 3D graphics.

2. **Start development servers**

Option A - Single command (runs Next.js + Slice Machine):
```bash
npm run dev
```

Option B - Separate terminals (recommended for Windows):
```bash
# Terminal 1
npm run next:dev

# Terminal 2  
npm run slicemachine
```

3. **Open your browser**
- Main site: `http://localhost:3000`
- Slice Machine: `http://localhost:9999`

---

## 🛍️ Checkout Feature

The app includes a complete interactive checkout experience with multiple flavors:

**Available Flavors:**
- 🍉 Watermelon Crush
- 🍓 Strawberry Lemonade
- 🍋 Lemon Lime
- 🍇 Grape Goodness
- 🍒 Black Cherry

**Checkout Features:**
- **Flavor Selection** - Add any combination of 5 flavors to your cart
- **Dynamic Cart** - Each flavor displayed with unique gradient color
- **Quantity Controls** - Increase/decrease quantities or remove items
- **Smart Pricing** - $35.99 per 12-pack (automatic per-can calculation)
- **Order Summary** - Real-time totals with shipping & tax
- **Complete Form** - Contact, shipping, and payment information
- **Order Confirmation** - Success screen with transaction details

**Access Checkout:**
- Click "Shop Now" button above the footer
- Or visit directly: `http://localhost:3000/checkout`

**Pricing:**
- 12 cans = $35.99
- Per can = $3.00 (rounded)
- Shipping = $5.99
- Tax = 8%

*Note: Mock payment gateway - no real transactions*

---

## 📁 Project Structure

```
fizzyfrontend/
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── checkout/        # Checkout & payment page
│   │   └── [uid]/           # Dynamic Prismic pages
│   ├── components/          # React components
│   │   ├── Button.tsx       # CTA button with checkout routing
│   │   ├── FloatingCan.tsx  # 3D can component
│   │   └── ...
│   ├── slices/              # Prismic slices
│   │   ├── Hero/
│   │   ├── Carousel/
│   │   └── ...
│   └── hooks/               # Custom React hooks
├── public/                  # Static assets
│   ├── fonts/
│   ├── hdr/                # HDR environment maps
│   └── Soda-can.gltf       # 3D model
└── customtypes/            # Prismic content types
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** React Three Fiber (@react-three/fiber)
- **Animations:** GSAP
- **CMS:** Prismic
- **State:** Zustand
- **3D Models:** Three.js

---

## 🎨 Key Components

- **Hero Slice** - Animated hero section with 3D can
- **Carousel** - Product showcase carousel
- **SkyDive** - Immersive 3D scene
- **Checkout Page** - Complete payment flow simulation

---

## 📜 License

Apache License 2.0

---

## 🙏 Acknowledgements

Built with modern web technologies and best practices for interactive 3D web experiences.

