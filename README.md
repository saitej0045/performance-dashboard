# 🚀 High-Performance Real-Time Dashboard

A production-grade dashboard built with **Next.js 14 App Router** that smoothly handles **10,000+ data points** at **60 FPS** using custom Canvas rendering.

## ✨ Features

### 📊 **Visualization Types**
- **Line Chart** - Smooth real-time CPU usage tracking
- **Bar Chart** - Memory usage distribution
- **Scatter Plot** - Network traffic patterns
- **Heatmap** - Data density visualization

### ⚡ **Performance Features**
- ✅ Handles 10,000+ data points without lag
- ✅ Real-time updates every 100ms
- ✅ Maintains 60 FPS during updates
- ✅ Virtual scrolling for large datasets
- ✅ Memory-efficient data management

### 🎛️ **Interactive Controls**
- Zoom in/out on charts
- Time range filtering (1min, 5min, 1hour, all)
- Pause/Resume data streaming
- Reset view controls

### 📈 **Performance Monitoring**
- Live FPS counter
- Memory usage tracker
- Active data points display

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Rendering**: Custom Canvas API (no chart libraries)
- **Icons**: Lucide React

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd performance-dashboard

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

### Production Build
```bash
npm run build
npm start
```

## 🎯 Performance Testing

### Test 10,000+ Data Points
1. Open the dashboard
2. Check the FPS counter (should maintain 55-60 FPS)
3. Observe memory usage (should stay under 100MB growth per hour)

### Stress Test
1. Keep dashboard running for 10+ minutes
2. Monitor FPS stability
3. Check memory usage doesn't leak

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📁 Project Structure
```
app/
├── dashboard/
│   └── page.tsx          # Main dashboard with all components
├── layout.tsx            # Root layout
└── globals.css           # Global styles

lib/
└── types.ts              # TypeScript interfaces
```

## 🎨 Customization

### Change Colors
Edit the gradient colors in `app/dashboard/page.tsx`:
```tsx
// Stats cards
from-blue-500 to-blue-600    // CPU
from-purple-500 to-purple-600 // Memory
from-green-500 to-green-600   // Network
```

### Adjust Data Update Frequency
In the `useEffect` for data streaming:
```tsx
const interval = setInterval(() => {
  // ...
}, 100); // Change this value (milliseconds)
```

### Modify Data Point Count
In the initial state:
```tsx
const [data, setData] = useState(() => 
  generateInitialDataset(10000) // Change this number
);
```

## 🔧 Next.js Optimizations Used

- **Server Components**: Used for static layout
- **Client Components**: Only for interactive dashboard
- **React.memo**: Prevents unnecessary re-renders
- **useMemo**: Memoizes expensive calculations
- **useCallback**: Memoizes event handlers
- **RequestAnimationFrame**: Smooth canvas rendering
- **Virtual Scrolling**: Efficient table rendering

## 📝 License

MIT License - feel free to use for learning and projects

## 👨‍💻 Author

Built as a technical assessment demonstrating:
- Advanced React performance optimization
- Next.js 14 App Router mastery
- Custom Canvas rendering
- Real-time data handling