export const products = [
  // MOBILES
  { id: 1, name: "Samsung Galaxy S24 Ultra 5G", category: "Mobiles", brand: "Samsung", price: 129999, rating: 4.8, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600", description: "200MP Quad Telephoto camera, Snapdragon 8 Gen 3, built-in S Pen, Titanium frame." },
  { id: 2, name: "Apple iPhone 15 Pro Max", category: "Mobiles", brand: "Apple", price: 148900, rating: 4.9, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600", description: "A17 Pro chip, 5x Optical Zoom, Aerospace-grade Titanium design, USB-C." },
  { id: 3, name: "OnePlus 12 5G", category: "Mobiles", brand: "OnePlus", price: 64999, rating: 4.7, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600", description: "Hasselblad camera system, 100W SUPERVOOC fast charging, 2K 120Hz ProXDR display." },
  { id: 4, name: "Google Pixel 8 Pro", category: "Mobiles", brand: "Google", price: 98999, rating: 4.6, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600", description: "Google Tensor G3, AI photo editing tools, 7 years of OS & security updates." },

  // LAPTOPS
  { id: 5, name: "Apple MacBook Air M3 (15-inch)", category: "Laptops", brand: "Apple", price: 134900, rating: 4.9, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600", description: "Supercharged by M3 chip, 18-hour battery life, Liquid Retina display, 16GB RAM." },
  { id: 6, name: "HP Pavilion Plus 14 OLED", category: "Laptops", brand: "HP", price: 78999, rating: 4.5, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600", description: "Intel Core Ultra 7, 2.8K OLED display, 16GB LPDDR5X RAM, 1TB Gen4 SSD." },
  { id: 7, name: "Dell XPS 13 Ultrabook", category: "Laptops", brand: "Dell", price: 119990, rating: 4.7, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600", description: "InfinityEdge FHD+ touch display, machined aluminum chassis, ultra-portable." },
  { id: 8, name: "ASUS ROG Strix G16 Gaming Laptop", category: "Laptops", brand: "ASUS", price: 114990, rating: 4.8, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600", description: "Intel Core i7-13650HX, NVIDIA RTX 4060 8GB, 165Hz FHD+ gaming panel." },

  // AUDIO
  { id: 9, name: "Sony WH-1000XM5 ANC Headphones", category: "Audio", brand: "Sony", price: 26990, rating: 4.9, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", description: "Industry-leading noise cancellation, 30-hour battery, crystal clear hands-free calling." },
  { id: 10, name: "Apple AirPods Pro (2nd Gen)", category: "Audio", brand: "Apple", price: 24900, rating: 4.8, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600", description: "2x Active Noise Cancellation, Adaptive Transparency, MagSafe USB-C charging case." },
  { id: 11, name: "JBL Charge 5 Bluetooth Speaker", category: "Audio", brand: "JBL", price: 14999, rating: 4.6, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600", description: "Bold JBL Original Pro Sound, IP67 waterproof & dustproof, 20 hours playtime." },
  { id: 12, name: "Bose SoundLink Flex Speaker", category: "Audio", brand: "Bose", price: 15900, rating: 4.7, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600", description: "PositionIQ technology automatically detects orientation for optimal sound." },

  // WEARABLES & TABLETS
  { id: 13, name: "Apple Watch Series 9 GPS", category: "Wearables", brand: "Apple", price: 41900, rating: 4.8, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", description: "S9 SiP, Double Tap gesture, Blood Oxygen & ECG apps, Always-On Retina display." },
  { id: 14, name: "Samsung Galaxy Watch 6 Classic", category: "Wearables", brand: "Samsung", price: 31999, rating: 4.6, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600", description: "Iconic rotating bezel, advanced sleep coaching, Sapphire Crystal glass." },
  { id: 15, name: "Apple iPad Air M2 (11-inch)", category: "Tablets", brand: "Apple", price: 59900, rating: 4.8, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600", description: "M2 chip performance, Liquid Retina display, supports Apple Pencil Pro." },
  { id: 16, name: "Samsung Galaxy Tab S9 FE+", category: "Tablets", brand: "Samsung", price: 46999, rating: 4.5, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600", description: "12.4-inch 90Hz display, S Pen included in box, IP68 water & dust resistance." },

  // GAMING & MONITORS
  { id: 17, name: "Sony PlayStation 5 Slim Console", category: "Gaming", brand: "Sony", price: 54990, rating: 4.9, image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600", description: "1TB ultra-high-speed SSD, Ray Tracing, 4K-TV gaming up to 120fps, DualSense controller." },
  { id: 18, name: "LG UltraGear 27-inch 2K Gaming Monitor", category: "Monitors", brand: "LG", price: 24499, rating: 4.7, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600", description: "QHD Nano IPS, 180Hz refresh rate, 1ms GtG, NVIDIA G-SYNC compatible." },
  { id: 19, name: "Sony Bravia 55-inch 4K Google TV", category: "Smart TVs", brand: "Sony", price: 57990, rating: 4.8, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600", description: "4K HDR Processor X1, Dolby Vision & Atmos, Google TV with voice search." },

  // CAMERAS & ACCESSORIES
  { id: 20, name: "Canon EOS R50 Mirrorless Camera", category: "Cameras", brand: "Canon", price: 65995, rating: 4.7, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600", description: "24.2MP APS-C CMOS sensor, 4K 30p uncropped video, Dual Pixel CMOS AF II." },
  { id: 21, name: "DJI Mini 4 Pro Drone", category: "Cameras", brand: "DJI", price: 94999, rating: 4.9, image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600", description: "Under 249g, 4K/60fps HDR vertical shooting, omnidirectional obstacle sensing." },
  { id: 22, name: "Logitech MX Mechanical Wireless Keyboard", category: "Accessories", brand: "Logitech", price: 14995, rating: 4.8, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600", description: "Tactile quiet switches, smart illumination, multi-device Bluetooth & Logi Bolt." },
  { id: 23, name: "Logitech MX Master 3S Wireless Mouse", category: "Accessories", brand: "Logitech", price: 9495, rating: 4.9, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600", description: "8K DPI track-on-glass sensor, quiet clicks, MagSpeed electromagnetic scrolling." },
  { id: 24, name: "Samsung T7 Shield 1TB Portable SSD", category: "Accessories", brand: "Samsung", price: 9999, rating: 4.8, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600", description: "Up to 1,050 MB/s read/write speeds, rugged IP65 water & dust resistant." },
  { id: 25, name: "Amazon Echo Dot (5th Gen) Smart Speaker", category: "Smart Home", brand: "Amazon", price: 5499, rating: 4.6, image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600", description: "Bigger vibrant sound, built-in temperature sensor, Alexa voice smart home hub." }
];

export const categories = [
  "All",
  "Mobiles",
  "Laptops",
  "Audio",
  "Wearables",
  "Tablets",
  "Gaming",
  "Monitors",
  "Smart TVs",
  "Cameras",
  "Smart Home",
  "Accessories",
];