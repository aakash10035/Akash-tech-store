import React, { useState, useEffect } from "react";
import { products, categories } from "./data/products";

const VERSION_IMAGES_CACHE = new Map();

const RAM_TIERS = [
  { ram: "4GB", storage: "64GB", extraPrice: 0 },
  { ram: "6GB", storage: "128GB", extraPrice: 2500 },
  { ram: "8GB", storage: "128GB", extraPrice: 5000 },
  { ram: "12GB", storage: "256GB", extraPrice: 9500 },
];

const CATEGORY_IMAGE_POOLS = {
  Mobiles: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600",
    "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600",
  ],
  Laptops: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
  ],
  Audio: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600",
  ],
  Tablets: [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600",
  ],
  Gaming: [
    "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
    "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600",
  ],
  Monitors: [
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
    "https://images.unsplash.com/photo-1585792180665-576e22681986?w=600",
  ],
  "Smart TVs": [
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600",
  ],
  Cameras: [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600",
  ],
  Wearables: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600",
  ],
  "Smart Home": [
    "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600",
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  ],
};

const BRAND_IMAGE_POOLS = {
  samsung: [
    "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  ],
  apple: [
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600",
    "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600",
  ],
  oneplus: [
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  ],
  google: [
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600",
  ],
};

function getStringHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function getFallbackGalleryImages(versionTitle, categoryName) {
  const pool =
    CATEGORY_IMAGE_POOLS[categoryName] || CATEGORY_IMAGE_POOLS.Mobiles;
  const cleanKey = (versionTitle || "device").toLowerCase().trim();
  const hash = getStringHash(cleanKey);

  // ప్రతి మోడల్‌కి వేర్వేరు 4 ఫోటోలు (Front, Back, Angle, Detail) వచ్చేలా ఆటోమేటిక్ డిస్ట్రిబ్యూషన్
  return [0, 1, 2, 3].map((step) => {
    const idx = (hash + step * 2 + (hash % pool.length)) % pool.length;
    return pool[idx];
  });
}

function getFallbackVersionImage(versionTitle, categoryName) {
  return getFallbackGalleryImages(versionTitle, categoryName)[0];
}

// Fetch multiple original photos of ANY searched brand/model dynamically
async function fetchMultiAngleImages(versionTitle, categoryName, signal) {
  const cleanTitle = versionTitle
    .replace(/\([^)]*\)/g, "")
    .replace(
      /\b(4GB|6GB|8GB|12GB|16GB|64GB|128GB|256GB|512GB|1TB|RAM|ROM|STORAGE|5G|4G|Laptop|Mobile|Phone)\b/gi,
      ""
    )
    .replace(/\s+/g, " ")
    .trim();

  const cacheKey = `${cleanTitle.toLowerCase()}::${categoryName}::clean_v4`;
  if (VERSION_IMAGES_CACHE.has(cacheKey)) {
    return VERSION_IMAGES_CACHE.get(cacheKey);
  }

  try {
    const query = encodeURIComponent(cleanTitle);
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${query}&gsrlimit=15&prop=imageinfo&iiprop=url&format=json&origin=*`;
    const res = await fetch(url, { signal });
    const data = await res.json();
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

    const keywords = cleanTitle
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);

    const matchedUrls = pages
      .map((p) => ({
        title: (p?.title || "").toLowerCase(),
        url: p?.imageinfo?.[0]?.url || "",
      }))
      .filter(
        (item) =>
          /\.(jpg|jpeg|png|webp)$/i.test(item.url) &&
          !/svg|icon|logo|flag|map|diagram|screenshot/i.test(item.url) &&
          keywords.some((kw) => item.title.includes(kw))
      )
      .map((item) => item.url);

    // కేవలం ఆ మోడల్‌కి దొరికిన అసలైన ఫోటోలను మాత్రమే సేవ్ చేస్తుంది (వేరే బ్రాండ్ ఫోటోలు కలపదు)
    const uniqueRealUrls = [...new Set(matchedUrls)].slice(0, 4);
    VERSION_IMAGES_CACHE.set(cacheKey, uniqueRealUrls);
    return uniqueRealUrls;
  } catch {
    return [];
  }
}
async function fetchVersionImage(versionTitle, categoryName, signal) {
  const angles = await fetchMultiAngleImages(versionTitle, categoryName, signal);
  return angles[0] || getFallbackVersionImage(versionTitle, categoryName);
}
function getProductSpecifications(product) {
  if (product.specs) return product.specs;

  const baseSpecs = {
    Brand: product.brand,
    Model: product.name,
    Category: product.category,
    "Customer Rating": `${product.rating} / 5.0 ★`,
    "In The Box": `${product.name}, Charging Cable, User Manual, Warranty Card`,
    Warranty: "1 Year Manufacturer Official Warranty",
  };

  const categorySpecific = {
    Mobiles: {
      Display: "6.7-inch Super Retina / AMOLED 120Hz LTPO Display",
      Processor: "Flagship Octa-Core 5G Chipset",
      "RAM & Storage": product.ram
        ? `${product.ram} RAM • ${product.storage || "128GB"} UFS Storage`
        : "4GB / 6GB / 8GB / 12GB RAM • 64GB–256GB UFS Storage",
      Camera: "Pro Triple Rear Camera with OIS + 4K 60fps Video",
      Battery: "5000mAh All-Day Battery with Fast Charging",
      Network: "Dual SIM 5G, Wi-Fi 6E/7, Bluetooth 5.3, NFC, USB-C",
    },
    Laptops: {
      Processor: "Latest Gen Multi-Core High-Performance CPU",
      "Memory & Storage": product.ram
        ? `${product.ram} RAM • ${product.storage || "512GB"} NVMe SSD`
        : "8GB / 16GB DDR5 RAM • 512GB / 1TB NVMe SSD",
      Display: "14-inch / 15.6-inch Anti-Glare High Refresh Rate Display",
      Graphics: "Integrated / Dedicated NVIDIA GeForce RTX Graphics",
      "Battery & Charging": "Up to 12–18 Hours Backup with Fast Adapter",
      Ports: "Thunderbolt / USB-C, USB 3.2, HDMI, 3.5mm Audio Jack",
    },
    Audio: {
      "Driver Unit": "Custom High-Excursion Dynamic Audio Drivers",
      Connectivity: "Bluetooth 5.3 with Multipoint Pairing",
      "Noise Control": "Active Noise Cancellation (ANC) & Transparency Mode",
      "Battery Life": "Up to 30 Hours Playback with Quick Charge",
      "Water Resistance": "IPX5 / IP67 Dust & Splash Resistant",
      Microphone: "Built-in HD Voice Isolation Microphones",
    },
    Tablets: {
      Display: "11-inch / 12.4-inch High-Resolution Liquid / AMOLED Display",
      Processor: "Desktop-Class Multi-Core Tablet Chipset",
      "Stylus Support": "Supports Magnetic Stylus & Magic Keyboard",
      Speakers: "Quad Stereo Speakers with Dolby Atmos",
      Battery: "Up to 10–14 Hours Video & Productivity Backup",
    },
    Gaming: {
      Resolution: "Up to 4K Ultra HD @ 120fps HDR Output",
      Storage: "Ultra-High-Speed Custom NVMe SSD",
      Audio: "3D Spatial Tempest Surround Audio",
      Controller: "Haptic Feedback & Adaptive Trigger Wireless Controller",
    },
    Monitors: {
      "Panel Type": "IPS / Curved VA Anti-Glare Gaming & Creator Panel",
      "Refresh Rate": "165Hz / 180Hz Ultra-Smooth Refresh Rate",
      "Response Time": "1ms GtG Low Motion Blur",
      "Color Gamut": "99% sRGB / DCI-P3 Wide Color Accuracy",
      Connectivity: "HDMI 2.1, DisplayPort 1.4, USB Hub, Audio Out",
    },
    "Smart TVs": {
      Resolution: "4K Ultra HD (3840 × 2160) HDR10+ & Dolby Vision",
      "Smart OS": "Google TV / Tizen / webOS with Voice Remote",
      Sound: "30W–40W Dolby Atmos Cinematic Speakers",
      Connectivity: "3× HDMI (eARC), 2× USB, Dual-Band Wi-Fi, Bluetooth",
    },
    Cameras: {
      Sensor: "High-Resolution CMOS Sensor with Advanced Image Processor",
      "Video Recording": "4K 30p / 60p HDR Uncropped Video Recording",
      Autofocus: "Real-Time Eye & Subject Tracking Autofocus",
      Connectivity: "Wi-Fi, Bluetooth, USB-C, Micro HDMI, SD UHS-II Slot",
    },
    Wearables: {
      Display: "Always-On Retina / AMOLED Sapphire Crystal Display",
      Sensors: "Heart Rate, SpO2 Blood Oxygen, ECG, Sleep & Stress Monitor",
      "Water Resistance": "5ATM / IP68 Swimproof & Dust Resistant",
      Navigation: "Built-in Multi-Band GPS & Workout Tracking",
    },
    "Smart Home": {
      "Voice Assistant": "Hands-Free Far-Field Smart Voice Recognition",
      Connectivity: "Dual-Band Wi-Fi, Bluetooth Low Energy, Matter Smart Hub",
      Audio: "360° Room-Filling Crisp Directional Speaker",
    },
    Accessories: {
      Build: "Premium Ergonomic & Durable Matte Finish",
      Compatibility: "Windows, macOS, iPadOS, Android & Linux",
      Connectivity: "Plug & Play USB-C / Wireless Bluetooth 5.3",
    },
  };

  return {
    ...baseSpecs,
    ...(categorySpecific[product.category] || {}),
  };
}

function detectCategoryFromQuery(lowerQuery, explicitCategory = "") {
  if (explicitCategory && explicitCategory !== "All") {
    return explicitCategory;
  }
  if (
    /laptop|macbook|notebook|pavilion|thinkpad|ideapad|rog|nitro|omen|zenbook|xps|victus|katana/i.test(
      lowerQuery
    )
  ) {
    return "Laptops";
  }
  if (
    /headphone|earbud|airpod|speaker|soundbar|anc|jbl|bose|marshall|boat|sony xm|audio/i.test(
      lowerQuery
    )
  ) {
    return "Audio";
  }
  if (/watch|band|wearable|smartwatch/i.test(lowerQuery)) {
    return "Wearables";
  }
  if (/tablet|ipad|tab/i.test(lowerQuery)) {
    return "Tablets";
  }
  if (/tv|monitor|display|oled|bravia|ultragear/i.test(lowerQuery)) {
    return "Monitors";
  }
  if (/camera|dslr|mirrorless|canon|drone|dji/i.test(lowerQuery)) {
    return "Cameras";
  }
  if (/ps5|playstation|xbox|console|gaming|controller/i.test(lowerQuery)) {
    return "Gaming";
  }
  return "Mobiles";
}

function buildDynamicRelatedItems(rawQuery, explicitCategory = "") {
  const clean = rawQuery.trim();
  if (clean.length < 2) return [];

  const titleBase = clean
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const lower = clean.toLowerCase();
  const categoryName = detectCategoryFromQuery(lower, explicitCategory);

  if (categoryName === "Mobiles" || categoryName === "Tablets") {
    return RAM_TIERS.map((tier, idx) => {
      const fullName = `${titleBase} (${tier.ram} RAM, ${tier.storage})`;
      const gallery = getFallbackGalleryImages(titleBase, categoryName);
      return {
        id: `dyn-${categoryName.toLowerCase()}-${lower.replace(
          /[^a-z0-9]/g,
          ""
        )}-${tier.ram}-${idx}`,
        baseModel: titleBase,
        name: fullName,
        category: categoryName,
        brand: titleBase.split(" ")[0],
        ram: tier.ram,
        storage: tier.storage,
        price: 13999 + tier.extraPrice,
        rating: 4.4 + idx * 0.1,
        image: gallery[0],
        images: gallery,
        description: `${fullName} — ${categoryName} with ${tier.ram} RAM, ${tier.storage} storage, smooth display, and fast charging.`,
      };
    });
  }

  const variantSuffixes = [
    {
      suffix: "Standard Edition",
      price: 16999,
      rating: 4.5,
      note: "Reliable everyday performance, crisp display, and all-day battery.",
    },
    {
      suffix: "Pro Edition",
      price: 24999,
      rating: 4.7,
      note: "Pro series edition with upgraded performance and fast charging.",
    },
    {
      suffix: "Lite Edition",
      price: 13999,
      rating: 4.3,
      note: "Lightweight edition with smooth daily responsiveness.",
    },
    {
      suffix: "Ultra / Max Edition",
      price: 38999,
      rating: 4.8,
      note: "Top-tier flagship variant with expanded capacity and flagship hardware.",
    },
  ];

  return variantSuffixes.map((v, idx) => {
    const fullName = `${titleBase} ${v.suffix}`;
    const gallery = getFallbackGalleryImages(fullName, categoryName);
    return {
      id: `dyn-${lower.replace(/[^a-z0-9]/g, "")}-${idx}`,
      baseModel: titleBase,
      name: fullName,
      category: categoryName,
      brand: titleBase.split(" ")[0],
      price: v.price,
      rating: v.rating,
      image: gallery[0],
      images: gallery,
      description: `${fullName} — ${v.note}`,
    };
  });
}

function expandApiProductWithVariants(item, angles = [], fallbackBrand = "Brand") {
  const catName =
    item.category === "smartphones"
      ? "Mobiles"
      : item.category === "laptops"
      ? "Laptops"
      : item.category === "tablets"
      ? "Tablets"
      : "Accessories";

  const basePrice = Math.round((item.price || 100) * 84);
  const resolvedBrand = item.brand || item.title.split(" ")[0] || fallbackBrand;
  const fallbackGallery = getFallbackGalleryImages(item.title, catName);
  const apiImages = Array.isArray(item.images) ? item.images.filter(Boolean) : [];
  const mergedGallery = [
    ...new Set([
      ...(item.thumbnail ? [item.thumbnail] : []),
      ...apiImages,
      ...angles,
      ...fallbackGallery,
    ]),
  ].slice(0, 5);

  const primaryImage = mergedGallery[0] || fallbackGallery[0];

  if (catName === "Mobiles" || catName === "Tablets") {
    return RAM_TIERS.map((tier) => ({
      id: `live-${item.id}-${tier.ram}`,
      baseModel: item.title,
      name: `${item.title} (${tier.ram} RAM, ${tier.storage})`,
      category: catName,
      brand: resolvedBrand,
      ram: tier.ram,
      storage: tier.storage,
      price: basePrice + tier.extraPrice,
      rating: item.rating || 4.5,
      image: primaryImage,
      images: mergedGallery,
      description:
        item.description ||
        `${item.title} with ${tier.ram} RAM and ${tier.storage} internal storage.`,
    }));
  }

  return [
    {
      id: `live-${item.id}`,
      baseModel: item.title,
      name: item.title,
      category: catName,
      brand: resolvedBrand,
      price: basePrice,
      rating: item.rating || 4.5,
      image: primaryImage,
      images: mergedGallery,
      description: item.description || `${item.title} device.`,
    },
  ];
}

function ProductCard({ product, onOpenProduct, onAddToCart }) {
  const cardImg =
    product.image ||
    (product.images && product.images[0]) ||
    getFallbackVersionImage(product.name, product.category);

  return (
    <div className="product-card">
      <div className="product-image" onClick={() => onOpenProduct(product)}>
        <img
          src={cardImg}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = getFallbackVersionImage(
              product.name,
              product.category
            );
          }}
        />
        <span className="rating-badge">★ {product.rating}</span>
      </div>
      <div className="card-body">
        <p className="product-brand">
          {product.brand} • {product.category}
          {product.ram ? ` • ${product.ram} RAM` : ""}
        </p>
        <h3 onClick={() => onOpenProduct(product)}>{product.name}</h3>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>
      </div>
      <div className="card-actions">
        <button onClick={() => onAddToCart(product, 1)}>Add to Cart</button>
        <button className="view-button" onClick={() => onOpenProduct(product)}>
          View Details
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  const [activePage, setActivePage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedRam, setSelectedRam] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [liveDetailsAngles, setLiveDetailsAngles] = useState([]);
  const [detailsQty, setDetailsQty] = useState(1);
  const [search, setSearch] = useState("");
  const [toastMsg, setToastMsg] = useState("");

  // Live API & Per-Version Dynamic Image State
  const [liveApiProducts, setLiveApiProducts] = useState([]);
  const [dynamicItemsWithImages, setDynamicItemsWithImages] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // Persistent Cart
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("akash_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persistent Orders
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("akash_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Real Location State
  const [locationText, setLocationText] = useState(() => {
    try {
      return (
        localStorage.getItem("akash_location") || "Select Delivery Location"
      );
    } catch {
      return "Select Delivery Location";
    }
  });
  const [detectingLoc, setDetectingLoc] = useState(false);

  // Checkout Form State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI / PhonePe / GPay");

  useEffect(() => {
    try {
      localStorage.setItem("akash_cart", JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem("akash_orders", JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  // Load brand/model-specific multi-angle images whenever Details page opens
  useEffect(() => {
    if (activePage !== "details" || !selectedProduct) {
      setLiveDetailsAngles([]);
      return;
    }

    const controller = new AbortController();
    fetchMultiAngleImages(
      selectedProduct.name,
      selectedProduct.category,
      controller.signal
    ).then((urls) => {
      setLiveDetailsAngles(urls);
    });

    return () => controller.abort();
  }, [activePage, selectedProduct]);

  // Fetch live matching items + variants + multi-angle original photos
  useEffect(() => {
    const q = search.trim();
    const isCategoryBrowse =
      activePage === "products" && selectedCategory !== "All";
    const isDetailsBrowse =
      activePage === "details" && Boolean(selectedProduct);

    if (q.length < 2 && !isCategoryBrowse && !isDetailsBrowse) {
      setLiveApiProducts([]);
      setDynamicItemsWithImages([]);
      return;
    }

    const effectiveQuery =
      q.length >= 2
        ? q
        : selectedProduct?.baseModel ||
          selectedProduct?.name?.replace(/\([^)]*\)/g, "").trim() ||
          (selectedCategory === "Mobiles"
            ? "smartphone"
            : selectedCategory === "Laptops"
            ? "laptop"
            : selectedCategory.toLowerCase());

    const baseVariants = buildDynamicRelatedItems(
      effectiveQuery,
      selectedProduct?.category || selectedCategory
    );
    setDynamicItemsWithImages(baseVariants);

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoadingSearch(true);
      try {
        const categoryToApiMap = {
          Mobiles: "smartphones",
          Laptops: "laptops",
          Tablets: "tablets",
          Audio: "mobile-accessories",
          Wearables: "mobile-accessories",
          Accessories: "mobile-accessories",
        };

        const apiUrl =
          q.length >= 2
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(
                q
              )}&limit=30`
            : categoryToApiMap[selectedCategory]
            ? `https://dummyjson.com/products/category/${categoryToApiMap[selectedCategory]}?limit=30`
            : `https://dummyjson.com/products/search?q=${encodeURIComponent(
                effectiveQuery
              )}&limit=30`;

        const apiRes = await fetch(apiUrl, { signal: controller.signal });
        const data = await apiRes.json();
        const rawItems = data.products || [];

        const uniqueTitles = [
          ...new Set([
            effectiveQuery,
            ...rawItems.slice(0, 12).map((item) => item.title),
          ]),
        ];

        const angleEntries = await Promise.all(
          uniqueTitles.map(async (title) => {
            const angles = await fetchMultiAngleImages(
              title,
              selectedProduct?.category || selectedCategory || "Mobiles",
              controller.signal
            );
            return [title.toLowerCase(), angles];
          })
        );
        const angleMap = new Map(angleEntries);

        const defaultAngles =
          angleMap.get(effectiveQuery.toLowerCase()) ||
          getFallbackGalleryImages(effectiveQuery, selectedCategory);

        const updatedDynVariants = baseVariants.map((variant) => ({
          ...variant,
          image: defaultAngles[0] || variant.image,
          images: [
            ...new Set([...defaultAngles, ...(variant.images || [])]),
          ].slice(0, 4),
        }));

        const mappedApiVariants = rawItems.flatMap((item) => {
          const itemAngles = angleMap.get(item.title.toLowerCase()) || [];
          return expandApiProductWithVariants(
            item,
            itemAngles,
            q ? q.toUpperCase() : "Device"
          );
        });

        setDynamicItemsWithImages(updatedDynVariants);
        setLiveApiProducts(mappedApiVariants);
      } catch {
        // Ignore abort errors
      } finally {
        setLoadingSearch(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, selectedCategory, activePage, selectedProduct]);

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  }

  function detectRealLocation() {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser.");
      return;
    }

    setDetectingLoc(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const addr = data.address || {};
          const area =
            addr.suburb || addr.neighbourhood || addr.road || addr.town || "";
          const city = addr.city || addr.state_district || addr.state || "";
          const postcode = addr.postcode || "";

          const formattedShort =
            [city, postcode].filter(Boolean).join(" - ") || "Location Detected";
          const formattedFull =
            data.display_name ||
            [area, city, postcode].filter(Boolean).join(", ");

          setLocationText(formattedShort);
          setDeliveryAddress(formattedFull);
          localStorage.setItem("akash_location", formattedShort);
          showToast(`Location updated: ${formattedShort}`);
        } catch {
          const coordsStr = `Lat: ${latitude.toFixed(
            4
          )}, Lng: ${longitude.toFixed(4)}`;
          setLocationText(coordsStr);
          setDeliveryAddress(coordsStr);
          showToast("GPS coordinates detected!");
        } finally {
          setDetectingLoc(false);
        }
      },
      () => {
        setDetectingLoc(false);
        showToast(
          "Location permission denied. Please allow location access in browser."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const allAvailableProducts = [
    ...products,
    ...liveApiProducts,
    ...dynamicItemsWithImages,
  ];

  const availableBrands = [
    "All",
    ...new Set(
      allAvailableProducts
        .filter(
          (p) => selectedCategory === "All" || p.category === selectedCategory
        )
        .map((p) => p.brand)
        .filter(Boolean)
    ),
  ];

  const ramFilterOptions = ["All", "4GB", "6GB", "8GB", "12GB"];

  const query = search.trim().toLowerCase();
  const keywords = query ? query.split(/\s+/) : [];

  const matchesCriteria = (product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesBrand =
      selectedBrand === "All" ||
      product.brand?.toLowerCase() === selectedBrand.toLowerCase();

    const matchesRam =
      selectedRam === "All" ||
      product.ram === selectedRam ||
      product.name?.toLowerCase().includes(`${selectedRam.toLowerCase()} ram`);

    if (!query) return matchesCategory && matchesBrand && matchesRam;

    const searchableText =
      `${product.name} ${product.brand || ""} ${product.category || ""} ${
        product.ram || ""
      } ${product.storage || ""} ${product.description || ""}`.toLowerCase();

    const matchesSearch = keywords.every((word) =>
      searchableText.includes(word)
    );

    return matchesCategory && matchesBrand && matchesRam && matchesSearch;
  };

  const localMatches = products.filter(matchesCriteria);
  const apiMatches = liveApiProducts.filter(matchesCriteria);
  const dynMatches = dynamicItemsWithImages.filter(matchesCriteria);

  const shouldIncludeLiveAndVariants =
    Boolean(query) || selectedCategory !== "All";

  const filteredProducts = shouldIncludeLiveAndVariants
    ? [
        ...localMatches,
        ...apiMatches.filter(
          (apiItem) =>
            !localMatches.some(
              (localItem) =>
                localItem.name.toLowerCase() === apiItem.name.toLowerCase()
            )
        ),
        ...dynMatches.filter(
          (dynItem) =>
            !localMatches.some(
              (localItem) =>
                localItem.name.toLowerCase() === dynItem.name.toLowerCase()
            ) &&
            !apiMatches.some(
              (apiItem) =>
                apiItem.name.toLowerCase() === dynItem.name.toLowerCase()
            )
        ),
      ]
    : localMatches;

  function openCategory(category) {
    setSelectedCategory(category);
    setSelectedBrand("All");
    setSelectedRam("All");
    setSearch("");
    setActivePage("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setActiveAngleIdx(0);
    setDetailsQty(1);
    setActivePage("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product, quantityToAdd = 1, redirectToCart = false) {
    const chosenImg =
      (product.images && product.images[activeAngleIdx]) || product.image;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id
      );
      if (existingIndex > -1) {
        return prevItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, qty: item.qty + quantityToAdd, image: chosenImg || item.image }
            : item
        );
      }
      return [...prevItems, { ...product, image: chosenImg, qty: quantityToAdd }];
    });

    showToast(`✓ ${quantityToAdd} × ${product.name} added to cart`);

    if (redirectToCart) {
      setActivePage("cart");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateQty(productId, delta) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function deleteCartItem(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function handleRealPlaceOrder(e) {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !deliveryAddress.trim()
    ) {
      showToast("Please fill Name, Phone Number, and Delivery Address.");
      return;
    }

    const newOrder = {
      orderId: "ATS-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      customerName,
      customerPhone,
      deliveryAddress,
      paymentMethod,
      items: cartItems,
      totalAmount: totalCartPrice,
      status: "Confirmed & Preparing for Dispatch",
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setActivePage("orders");
    showToast(`🎉 Order ${newOrder.orderId} placed successfully!`);
  }

  function handleProceedOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, status: "Proceeded to Shipping" }
          : order
      )
    );
    showToast(`✓ Order #${orderId} proceeded to shipping.`);
  }

  function handleCancelOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, status: "Order Cancelled" }
          : order
      )
    );
    showToast(`Order #${orderId} has been cancelled.`);
  }

  function handleRemoveOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.filter((order) => order.orderId !== orderId)
    );
    showToast(`Order #${orderId} removed from history.`);
  }

  const productSpecs = selectedProduct
    ? getProductSpecifications(selectedProduct)
    : {};

  const rawRealImages = selectedProduct
    ? [
        ...new Set([
          ...liveDetailsAngles,
          ...(Array.isArray(selectedProduct.images)
            ? selectedProduct.images
            : []),
          ...(selectedProduct.image ? [selectedProduct.image] : []),
        ]),
      ].filter(Boolean)
    : [];

  const baseRealImg =
    rawRealImages[0] ||
    getFallbackVersionImage(
      selectedProduct?.name || "Device",
      selectedProduct?.category || "Mobiles"
    );

  const detailsViewConfigs = [
    {
      label: "Front View",
      url: rawRealImages[0] || baseRealImg,
      style: {
        transform: "translate(0%, 0%) scale(1)",
        clipPath: "inset(0% 0% 0% 0% round 8px)",
        filter: "none",
      },
    },
    {
      label: "Back / Side",
      url: rawRealImages[1] || baseRealImg,
      style: rawRealImages[1]
        ? {
            transform: "translate(0%, 0%) scale(1)",
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            filter: "none",
          }
        : {
            transform: "translate(-14%, -6%) scale(1.55)",
            clipPath: "inset(8% 4% 8% 18% round 8px)",
            filter: "saturate(1.15) contrast(1.06)",
          },
    },
    {
      label: "Angle View",
      url: rawRealImages[2] || baseRealImg,
      style: rawRealImages[2]
        ? {
            transform: "translate(0%, 0%) scale(1)",
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            filter: "none",
          }
        : {
            transform: "translate(14%, 6%) scale(1.6)",
            clipPath: "inset(6% 18% 6% 4% round 8px)",
            filter: "hue-rotate(12deg) contrast(1.08)",
          },
    },
    {
      label: "Detail Zoom",
      url: rawRealImages[3] || baseRealImg,
      style: rawRealImages[3]
        ? {
            transform: "translate(0%, 0%) scale(1)",
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            filter: "none",
          }
        : {
            transform: "translate(8%, -14%) scale(2.05)",
            clipPath: "inset(10% 10% 10% 10% round 8px)",
            filter: "contrast(1.15) brightness(1.03)",
          },
    },
  ];

  const currentView =
    detailsViewConfigs[activeAngleIdx] || detailsViewConfigs[0];
  const productRelatedVariants = selectedProduct
    ? allAvailableProducts
        .filter(
          (p) =>
            p.category === selectedProduct.category && p.id !== selectedProduct.id
        )
        .slice(0, 8)
    : [];

  return (
    <div>
      {toastMsg && <div className="toast-banner">{toastMsg}</div>}

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <h2 onClick={() => setActivePage("home")}>Akash Tech Store</h2>
          <button
            className="location-pill"
            onClick={detectRealLocation}
            title="Click to detect your live GPS location"
          >
            📍 {detectingLoc ? "Detecting GPS..." : locationText}
          </button>
        </div>

        <input
          className="search-box"
          type="text"
          placeholder="Search Items"
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            if (value.trim() !== "") {
              setSelectedCategory("All");
              setSelectedBrand("All");
              setSelectedRam("All");
              if (activePage !== "products") {
                setActivePage("products");
              }
            }
          }}
        />

        <ul>
          <li>
            <button onClick={() => setActivePage("home")}>Home</button>
          </li>
          <li>
            <button onClick={() => openCategory("All")}>All Devices</button>
          </li>
          <li>
            <button onClick={() => setActivePage("orders")}>
              Orders ({orders.length})
            </button>
          </li>
          <li>
            <button
              className="nav-cart-btn"
              onClick={() => setActivePage("cart")}
            >
              🛒 Cart ({totalItemCount})
            </button>
          </li>
        </ul>
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <div>
          <section className="hero">
            <h1>Akash Tech Store</h1>
            <p>
              All Flagship Smartphones, Laptops, Audio, Gaming & Smart Electronics
              with Live GPS Delivery
            </p>
            <div className="hero-actions">
              <button
                className="hero-explore-btn"
                onClick={() => openCategory("All")}
              >
                Explore All Devices
              </button>
              <button className="hero-loc-btn" onClick={detectRealLocation}>
                📍 {detectingLoc ? "Detecting..." : "Set Live Delivery Location"}
              </button>
            </div>
          </section>

          <section className="category-section">
            <h1>Shop By Category</h1>
            <div className="category-container">
              {categories.slice(1).map((category) => (
                <button
                  className="category-button"
                  key={category}
                  onClick={() => openCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          <section className="home-products">
            <h1>Trending Electronics</h1>
            <div className="product-container">
              {products.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={openProduct}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
            <button onClick={() => openCategory("All")}>
              View All {products.length} Electronic Devices
            </button>
          </section>
        </div>
      )}

      {/* ALL PRODUCTS & SEARCH PAGE */}
      {activePage === "products" && (
        <section className="products-section">
          <h1>
            {search
              ? `Search Results for "${search}"`
              : `${selectedCategory} ${
                  selectedBrand !== "All" ? `• ${selectedBrand}` : "Electronics"
                } ${selectedRam !== "All" ? `• ${selectedRam} RAM` : ""}`}
          </h1>
          <h3>Showing {filteredProducts.length} devices</h3>

          {loadingSearch && (
            <p className="search-loading-text">
              Loading devices, variants & multi-angle photos...
            </p>
          )}

          <div className="category-container">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-button ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => openCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="brand-filter-bar">
            <span className="brand-filter-label">Filter by Company:</span>
            {availableBrands.map((brand) => (
              <button
                key={brand}
                className={`brand-chip ${
                  selectedBrand === brand ? "active" : ""
                }`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          {selectedCategory === "Mobiles" && (
            <div className="brand-filter-bar">
              <span className="brand-filter-label">Filter by RAM Variant:</span>
              {ramFilterOptions.map((ram) => (
                <button
                  key={ram}
                  className={`brand-chip ${
                    selectedRam === ram ? "active" : ""
                  }`}
                  onClick={() => setSelectedRam(ram)}
                >
                  {ram === "All" ? "All RAM" : `${ram} RAM`}
                </button>
              ))}
            </div>
          )}

          <div className="product-container">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={openProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-cart">
              No devices matched "{search}". Try searching another brand, RAM
              variant, or category.
            </div>
          )}
        </section>
      )}
      {/* PRODUCT DETAILS PAGE WITH MULTI-ANGLE GALLERY & VARIANTS */}
      {activePage === "details" && selectedProduct && (
        <section className="details-section">
          <button
            className="back-button"
            onClick={() => setActivePage("products")}
          >
            ← Back to Products
          </button>

          <div className="details-card">
            <div className="details-gallery-col">
              <div
                style={{
                  overflow: "hidden",
                  borderRadius: "12px",
                  background: "#0f172a",
                  height: "360px",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={currentView?.url || baseRealImg}
                  alt={`${selectedProduct.name} - ${
                    currentView?.label || "Front View"
                  }`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "all 0.3s ease",
                    transform: currentView?.style?.transform || "scale(1)",
                    clipPath: currentView?.style?.clipPath || "none",
                    filter: currentView?.style?.filter || "none",
                  }}
                  onError={(e) => {
                    e.currentTarget.src = getFallbackVersionImage(
                      selectedProduct.name,
                      selectedProduct.category
                    );
                  }}
                />
              </div>

              <div
                className="details-angle-thumbs"
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "12px",
                  flexWrap: "wrap",
                }}
              >
                {(detailsViewConfigs || []).map((view, idx) => (
                  <button
                    type="button"
                    key={`${view.label}-${idx}`}
                    onClick={() => setActiveAngleIdx(idx)}
                    style={{
                      padding: "4px",
                      borderRadius: "8px",
                      border:
                        activeAngleIdx === idx
                          ? "2px solid #0284c7"
                          : "1px solid #cbd5e1",
                      background: "#ffffff",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <div
                      style={{
                        width: "62px",
                        height: "62px",
                        overflow: "hidden",
                        borderRadius: "6px",
                        background: "#0f172a",
                      }}
                    >
                      <img
                        src={view.url}
                        alt={view.label}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "all 0.25s ease",
                          transform: view.style?.transform || "scale(1)",
                          clipPath: view.style?.clipPath || "none",
                          filter: view.style?.filter || "none",
                        }}
                        onError={(e) => {
                          e.currentTarget.src = getFallbackVersionImage(
                            selectedProduct.name,
                            selectedProduct.category
                          );
                        }}
                      />
                    </div>
                    <span style={{ fontSize: "11px", fontWeight: 600 }}>
                      {view.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="details-meta">
                {selectedProduct.brand} • {selectedProduct.category} • ★{" "}
                {selectedProduct.rating}
              </p>
              <h1>{selectedProduct.name}</h1>
              <h2>₹{selectedProduct.price.toLocaleString("en-IN")}</h2>
              <p className="details-desc">{selectedProduct.description}</p>

              <p className="delivery-est">
                🚚 Fast Delivery to: <strong>{locationText}</strong>
              </p>

              {/* QUANTITY SELECTOR + ADD TO CART */}
              <div className="details-purchase-row">
                <div className="details-qty-box">
                  <span className="qty-label">Qty:</span>
                  <button
                    type="button"
                    onClick={() => setDetailsQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span>{detailsQty}</span>
                  <button
                    type="button"
                    onClick={() => setDetailsQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="details-add-btn"
                  onClick={() => addToCart(selectedProduct, detailsQty, true)}
                >
                  Add {detailsQty > 1 ? `${detailsQty} Items ` : ""}to Cart (₹
                  {(selectedProduct.price * detailsQty).toLocaleString("en-IN")}
                  )
                </button>
              </div>
            </div>
          </div>

          {/* FULL SPECIFICATIONS TABLE ON THE SAME PAGE */}
          <div className="specs-section-card">
            <h2>All Specifications — {selectedProduct.name}</h2>
            <div className="specs-table">
              {Object.entries(productSpecs).map(([specKey, specValue]) => (
                <div className="spec-row" key={specKey}>
                  <span className="spec-key">{specKey}</span>
                  <span className="spec-value">{specValue}</span>
                </div>
              ))}
            </div>
          </div>

          <h2 className="related-title">
            All Variants & Related {selectedProduct.category}
          </h2>
          <div className="product-container">
            {productRelatedVariants.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={openProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>
      )}

      {/* CART & REAL CHECKOUT PAGE */}
      {activePage === "cart" && (
        <section className="products-section">
          <h1>My Shopping Cart</h1>
          <h3>Total Items: {totalItemCount}</h3>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty!</p>
              <button
                className="checkout-button"
                style={{ marginTop: "16px" }}
                onClick={() => openCategory("All")}
              >
                Browse Devices
              </button>
            </div>
          ) : (
            <div className="cart-checkout-grid">
              <div className="cart-container">
                {cartItems.map((product) => (
                  <div
                    className="cart-item"
                    key={product.id}
                    onClick={() => openProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = getFallbackVersionImage(
                          product.name,
                          product.category
                        );
                      }}
                    />

                    <div className="cart-info">
                      <h3>{product.name}</h3>
                      <p>{product.brand}</p>
                      <p>
                        Unit Price: ₹{product.price.toLocaleString("en-IN")}
                      </p>
                      <h3>
                        Subtotal: ₹
                        {(product.price * product.qty).toLocaleString("en-IN")}
                      </h3>

                      <div
                        className="qty-controls"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button onClick={() => updateQty(product.id, -1)}>
                          -
                        </button>
                        <span>{product.qty}</span>
                        <button onClick={() => updateQty(product.id, 1)}>
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="delete-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCartItem(product.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* REAL DELIVERY & ORDER FORM */}
              <form className="checkout-panel" onSubmit={handleRealPlaceOrder}>
                <h2>Delivery & Checkout</h2>

                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />

                <label>Mobile Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                />

                <div className="address-label-row">
                  <label>Delivery Address *</label>
                  <button
                    type="button"
                    className="gps-mini-btn"
                    onClick={detectRealLocation}
                  >
                    📍 {detectingLoc ? "Locating..." : "Use Live GPS"}
                  </button>
                </div>
                <textarea
                  rows="3"
                  placeholder="House No, Street, Area, City, Pincode"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  required
                />

                <label>Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="UPI / PhonePe / GPay">
                    UPI / PhonePe / GPay
                  </option>
                  <option value="Credit / Debit Card">
                    Credit / Debit Card
                  </option>
                  <option value="Cash on Delivery (COD)">
                    Cash on Delivery (COD)
                  </option>
                </select>

                <div className="bill-box">
                  <div>
                    <span>Items ({totalItemCount})</span>
                    <span>₹{totalCartPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <span>Delivery Charges</span>
                    <span className="free-tag">FREE</span>
                  </div>
                  <div className="grand-total-row">
                    <span>Total Payable</span>
                    <span>₹{totalCartPrice.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button type="submit" className="checkout-button full-width">
                  Confirm & Place Order
                </button>
              </form>
            </div>
          )}
        </section>
      )}

      {/* MY ORDERS PAGE */}
      {activePage === "orders" && (
        <section className="products-section">
          <h1>My Orders ({orders.length})</h1>
          <h3>Track, proceed, or cancel your placed orders</h3>

          {orders.length === 0 ? (
            <div className="empty-cart">
              No orders placed yet. Add devices to your cart and place an order!
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => {
                const isCancelled = order.status === "Order Cancelled";
                const isProceeded = order.status === "Proceeded to Shipping";

                return (
                  <div className="order-card" key={order.orderId}>
                    <div className="order-header">
                      <div>
                        <span className="order-id">Order #{order.orderId}</span>
                        <p className="order-date">Placed on {order.date}</p>
                      </div>
                      <span
                        className={`order-status-badge ${
                          isCancelled
                            ? "cancelled"
                            : isProceeded
                            ? "proceeded"
                            : ""
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="order-delivery-box">
                      <p>
                        <strong>Customer:</strong> {order.customerName} (
                        {order.customerPhone})
                      </p>
                      <p>
                        <strong>📍 Delivery Location:</strong>{" "}
                        {order.deliveryAddress}
                      </p>
                      <p>
                        <strong>💳 Payment:</strong> {order.paymentMethod}
                      </p>
                    </div>

                    <div className="order-items-mini">
                      {order.items.map((item) => (
                        <div key={item.id} className="order-mini-row">
                          <div className="order-item-left">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="order-thumb"
                              onError={(e) => {
                                e.currentTarget.src = getFallbackVersionImage(
                                  item.name,
                                  item.category
                                );
                              }}
                            />
                            <span>
                              {item.name} × {item.qty}
                            </span>
                          </div>
                          <span>
                            ₹{(item.price * item.qty).toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer-bar">
                      <div className="order-actions">
                        {!isCancelled && !isProceeded && (
                          <button
                            className="proceed-order-btn"
                            onClick={() => handleProceedOrder(order.orderId)}
                          >
                            Proceed
                          </button>
                        )}

                        {!isCancelled && (
                          <button
                            className="cancel-order-btn"
                            onClick={() => handleCancelOrder(order.orderId)}
                          >
                            Cancel Order
                          </button>
                        )}

                        <button
                          className="remove-order-btn"
                          onClick={() => handleRemoveOrder(order.orderId)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="order-footer-total">
                        Total Paid: ₹{order.totalAmount.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default HomePage;