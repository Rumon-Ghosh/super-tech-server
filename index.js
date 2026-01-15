const express = require("express");
const cors = require("cors");
const app = express();
// const cookieParser = require("cookie-parser");
const port = 5000;

app.use(express.json());
// app.use(cookieParser());
app.use(cors({
  origin: "https://super-tech-jade.vercel.app",
  credentials: true
}));

const items = [
  {
    id: 1,
    name: "MacBook Pro 14-inch",
    description: "Apple M2 Pro chip with exceptional performance and battery life.",
    price: 1999,
    image: "https://i.ibb.co/hJ45qhHC/hero-image.webp",
    category: "Laptop",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Dell XPS 13",
    description: "Compact and powerful ultrabook with InfinityEdge display.",
    price: 1499,
    image: "https://i.ibb.co/p6pvjjSz/Gear-Dell-XPS13-Review-LEAD.webp",
    category: "Laptop",
    rating: 4.6,
  },
  {
    id: 3,
    name: "iPhone 15 Pro",
    description: "Premium smartphone with A17 chip and advanced camera system.",
    price: 1199,
    image: "https://i.ibb.co/cKwZr8wq/i-Phone-15-Pro-Max-Main-Image.jpg",
    category: "Smartphone",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    description: "High-performance Android phone with stunning AMOLED display.",
    price: 1099,
    image: "https://i.ibb.co/G3tc8M0Y/Samsung-S24-Ultra-Titanium-Grey.jpg",
    category: "Smartphone",
    rating: 4.5,
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise-canceling wireless headphones.",
    price: 399,
    image: "https://i.ibb.co/VPdFsfj/20220704-1656928394-640411.jpg",
    category: "Headphones",
    rating: 4.9,
  },
  {
    id: 6,
    name: "AirPods Pro (2nd Gen)",
    description: "Active noise cancellation with spatial audio support.",
    price: 249,
    image: "https://i.ibb.co/35DfZyjT/68b720e4d1485.webp",
    category: "Audio",
    rating: 4.8,
  },
  {
    id: 7,
    name: "Apple Watch Series 9",
    description: "Advanced health tracking with always-on Retina display.",
    price: 429,
    image: "https://i.ibb.co/cKbMyqmg/Midnight-Aluminium-Case-with-Midnight-Sport-Band.png",
    category: "Wearables",
    rating: 4.6,
  },
  {
    id: 8,
    name: "Samsung Galaxy Watch 6",
    description: "Smartwatch with health insights and long battery life.",
    price: 349,
    image: "https://i.ibb.co/5WpkcN55/galaxy-watch6-banner-watch6-classic-mo.webp",
    category: "Wearables",
    rating: 4.4,
  },
  {
    id: 9,
    name: "Logitech MX Master 3S",
    description: "Advanced wireless mouse designed for productivity.",
    price: 99,
    image: "https://i.ibb.co/xSjZZqqr/Logitech-MX-Master-3-S-Pale-Gray-in-Bangladesh-2022-MC-Solution-BD-scaled-1200x900.webp",
    category: "Accessories",
    rating: 4.7,
  },
  {
    id: 10,
    name: "Keychron K8 Mechanical Keyboard",
    description: "Wireless mechanical keyboard with RGB backlight.",
    price: 129,
    image: "https://i.ibb.co/C3VHHxL1/design-medium.jpg",
    category: "Accessories",
    rating: 4.6,
  },
  {
    id: 11,
    name: "iPad Air (5th Gen)",
    description: "Powerful tablet with M1 chip and stunning Liquid Retina display.",
    price: 599,
    image: "https://i.ibb.co/v6bk0Dw0/i-Pad-Air-5th-Gen-Feature.jpg",
    category: "Tablet",
    rating: 4.7,
  },
  {
    id: 12,
    name: "ASUS ROG Gaming Monitor",
    description: "27-inch QHD gaming monitor with 165Hz refresh rate.",
    price: 499,
    image: "https://i.ibb.co/KpT8f5fL/asus-rog-swift-oled-pg32ucdm-32-inch-4k-oled-11719475248.webp",
    category: "Monitor",
    rating: 4.5,
  },
];


app.get('/', (req, res) => {
  res.send('Super Tech Running On Server!')
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  res.json(item);
});

app.post("/items", (req, res) => {
  const newItem = {
    id: items.length + 1,
    ...req.body
  };
  items.push(newItem);
  res.json({ success: true, item: newItem });
});

// app.post("/login", (req, res) => {
//   const { email, password } = req.body;

//   if (email === "admin@test.com" && password === "123456") {
//     res.cookie("auth", "true", {
//       httpOnly: true,
//       sameSite: "lax",
//       maxAge: 24 * 60 * 60 * 1000,
//       path: "/",
//       secure: development === "production",
//     });
//     return res.json({ success: true });
//   }

//   res.status(401).json({ success: false, message: "Invalid credentials" });
// });


app.listen(port, () => console.log(`Server running on port ${port}`));
