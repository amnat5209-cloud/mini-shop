# Mini Shop - ร้านค้าออนไลน์

ร้านค้าออนไลน์ที่สร้างด้วย React และ TypeScript พร้อม UI/UX ที่ทันสมัยและใช้งานง่าย

## ✨ คุณสมบัติหลัก

- 🎨 **Modern Design System** - ใช้ CSS Variables และ modern styling
- 📱 **Responsive Design** - รองรับทุกขนาดหน้าจอ
- 🔍 **Advanced Filtering** - ค้นหาและกรองสินค้าตามหมวดหมู่ ราคา และสถานะ
- 📊 **Smart Sorting** - เรียงลำดับสินค้าตามชื่อ ราคา และคะแนนรีวิว
- 🛒 **Interactive Product Cards** - Product cards ที่มี hover effects และ quick actions
- 🎯 **Hero Section** - หน้าแรกที่ดึงดูดด้วย hero section และ features
- 🏷️ **Product Badges** - แสดงสถานะสินค้า (ใหม่, ส่วนลด, สินค้าหมด)
- ⭐ **Rating System** - ระบบคะแนนรีวิวสินค้า

## 🚀 การเริ่มต้น

### ความต้องการของระบบ
- Node.js (เวอร์ชัน 18 หรือใหม่กว่า)
- npm หรือ yarn

### การติดตั้ง

1. Clone โปรเจค
```bash
git clone <repository-url>
cd mini-shop
```

2. ติดตั้ง dependencies
```bash
npm install
```

3. รันโปรเจคในโหมด development
```bash
npm run dev
```

4. เปิดเบราว์เซอร์ไปที่ `http://localhost:5173`

## 📁 โครงสร้างโปรเจค

```
mini-shop/
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx      # Product card component
│   │   └── ProductCard.css      # Product card styles
│   ├── layout/
│   │   ├── MainLayout.tsx       # Main layout component
│   │   └── MainLayout.css       # Layout styles
│   ├── pages/
│   │   ├── Home.tsx             # Home page
│   │   ├── Home.css             # Home page styles
│   │   ├── Products.tsx         # Products page
│   │   └── Products.css         # Products page styles
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # App entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
└── README.md                    # Project documentation
```

## 🎨 Design System

### Colors
- **Primary**: `#3b82f6` (Blue)
- **Primary Hover**: `#2563eb` (Dark Blue)
- **Accent**: `#f59e0b` (Orange)
- **Success**: `#10b981` (Green)
- **Danger**: `#ef4444` (Red)
- **Gray Scale**: 50-900 (Light to Dark)

### Typography
- **Font Family**: Inter, system fonts
- **Font Sizes**: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
- **Line Height**: 1.6 (body), 1.2 (headings)

### Spacing
- **Scale**: 0.25rem to 3rem (4px to 48px)
- **Container**: max-width 1200px

### Border Radius
- **Scale**: sm, md, lg, xl, 2xl
- **Cards**: xl (12px)

### Shadows
- **Scale**: sm, md, lg, xl
- **Cards**: md (default), xl (hover)

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

## 🛠️ เทคโนโลยีที่ใช้

- **Frontend Framework**: React 19.1.0
- **Language**: TypeScript
- **Build Tool**: Vite 6.3.5
- **Routing**: React Router DOM 7.6.0
- **Styling**: CSS with CSS Variables
- **State Management**: React Hooks (useState, useMemo)

## 🎯 ฟีเจอร์หลัก

### Home Page
- Hero section พร้อม call-to-action
- Features section แสดงจุดเด่นของร้านค้า
- Categories section แสดงหมวดหมู่สินค้า
- CTA section ชวนให้เริ่มช้อปปิ้ง

### Products Page
- Advanced filtering system
  - ค้นหาด้วยข้อความ
  - กรองตามหมวดหมู่
  - กรองตามช่วงราคา
  - แสดงเฉพาะสินค้าที่มีในคลัง
- Sorting options
  - เรียงตามชื่อ A-Z
  - เรียงตามราคา (ต่ำ-สูง, สูง-ต่ำ)
  - เรียงตามคะแนนรีวิว
- Responsive product grid
- No results state

### Product Cards
- Hover effects และ animations
- Quick view overlay
- Product badges (ใหม่, ส่วนลด, สินค้าหมด)
- Rating display
- Add to cart และ wishlist buttons
- Price formatting

### Navigation
- Sticky navigation bar
- Active link highlighting
- Cart icon with badge
- Responsive mobile menu
- Footer with social links

## 🔧 การพัฒนา

### Scripts
```bash
npm run dev          # รันในโหมด development
npm run build        # Build สำหรับ production
npm run preview      # Preview production build
npm run lint         # รัน ESLint
```

### การเพิ่มสินค้าใหม่
แก้ไขไฟล์ `src/pages/Products.tsx` และเพิ่มสินค้าใน array `products`:

```typescript
{
  name: "ชื่อสินค้า",
  description: "รายละเอียดสินค้า",
  price: ราคา,
  image: "URL รูปภาพ",
  category: "หมวดหมู่",
  rating: คะแนนรีวิว,
  inStock: true/false
}
```

## 🎨 การปรับแต่ง

### การเปลี่ยนสีหลัก
แก้ไข CSS variables ใน `src/index.css`:

```css
:root {
  --primary-color: #your-color;
  --primary-hover: #your-hover-color;
}
```

### การเพิ่มหมวดหมู่ใหม่
แก้ไข array `categories` ใน `src/pages/Products.tsx`

## 📄 License

MIT License - ดูรายละเอียดในไฟล์ LICENSE

## 🤝 การมีส่วนร่วม

1. Fork โปรเจค
2. สร้าง feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit การเปลี่ยนแปลง (`git commit -m 'Add some AmazingFeature'`)
4. Push ไปยัง branch (`git push origin feature/AmazingFeature`)
5. เปิด Pull Request

---

สร้างด้วย ❤️ โดยใช้ React และ TypeScript
