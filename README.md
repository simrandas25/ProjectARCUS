# ARCUS - Academic Resource & Clarity Unified System

A high-fidelity interactive prototype for an AI-powered academic platform designed to transform higher education operations.

## Overview

ARCUS is an integrated platform that addresses the core challenges faced by academic institutions:
- **Administrative chaos** through unified data dashboards
- **Faculty overload** via AI-powered grading and workflow automation
- **Fragmented systems** with seamless integration across SIS/LMS/ERP
- **Strategic uncertainty** using predictive analytics and scenario modeling

## Core Features

### 1. Strategic Dashboard
- Real-time institutional metrics and KPIs
- Strategic Risk Indicators with predictive alerts
- Unified data integration from multiple systems
- Faculty workload and student retention analytics

### 2. AI Grading Assistant
- Drag-and-drop rubric and submission upload
- AI-powered grading with confidence scores
- Detailed feedback generation linked to rubric criteria
- Built-in plagiarism detection
- Faculty maintains final control and override authority

### 3. Resource Optimization AI
- "What-if" scenario modeling
- Budget and workload impact projections
- AI-generated insights and recommendations
- ROI calculations and long-term forecasting

### 4. Research Hub
- Integrated research assistant
- Synthesis of internal and external data sources
- Automatic citation generation

### 5. ARCUS Connect
- University-wide collaboration forum
- Break down departmental silos
- Topic-based discussions and idea exchange

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router DOM

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── Navigation.tsx
├── pages/            # Main application pages
│   ├── Dashboard.tsx
│   ├── AIGrading.tsx
│   ├── ResourceOptimization.tsx
│   ├── ResearchHub.tsx
│   └── ARCUSConnect.tsx
├── lib/
│   └── utils.ts      # Utility functions
├── App.tsx           # Main app with routing
└── main.tsx          # Entry point
```

## Design Principles

- **Clean & Professional**: Light theme emphasizing clarity and readability
- **Intuitive UX**: Reduce cognitive load with clear, actionable insights
- **Trust & Reliability**: Balanced compositions and transparent data presentation
- **AI-Powered**: Intelligent assistance while maintaining human control

## Target User

**Dr. Evelyn Reed** - Dean of Academic Affairs
- Seeks operational efficiency and strategic clarity
- Frustrated by fragmented systems and administrative chaos
- Values demonstrable ROI and seamless integration
- Desires the "quiet hum of efficiency" in institutional operations

## License

Prototype for demonstration purposes.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
