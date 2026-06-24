const products = [
    {
      id: 1,
      name: "Nike Air Zoom Pegasus",
      category: "Ayakkabı",
      color: "Siyah",
      price: 1899,
      type: "koşu ayakkabısı",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      description:
        "Günlük koşu ve aktif kullanım için tasarlanmış hafif, rahat ve dinamik bir spor ayakkabı.",
      features: [
        "Hafif taban yapısı",
        "Günlük kullanım için rahat",
        "Koşu odaklı performans",
        "Şık siyah tasarım"
      ]
    },
    {
      id: 2,
      name: "Adidas Ultraboost 22",
      category: "Ayakkabı",
      color: "Beyaz",
      price: 2499,
      type: "koşu ayakkabısı",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
      description:
        "Enerji dönüşümü yüksek taban yapısıyla hem günlük kullanım hem antrenman için güçlü bir seçenek.",
      features: [
        "Enerji dönüşümü yüksek taban",
        "Yumuşak iç yapı",
        "Premium görünüm",
        "Uzun süreli kullanım"
      ]
    },
    {
      id: 3,
      name: "Puma Velocity Nitro",
      category: "Ayakkabı",
      color: "Siyah",
      price: 1699,
      type: "spor ayakkabı",
      image:
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80",
      description:
        "Fiyat-performans odaklı, sportif görünümü ve dengeli taban konforu ile öne çıkan model.",
      features: [
        "Fiyat performans",
        "Günlük + spor kullanım",
        "Hafif yapı",
        "Modern tasarım"
      ]
    },
    {
      id: 4,
      name: "Skechers Go Walk",
      category: "Ayakkabı",
      color: "Gri",
      price: 1399,
      type: "günlük ayakkabı",
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80",
      description:
        "Yumuşak tabanı ve sade tarzıyla uzun süre ayakta kalan kullanıcılar için ideal.",
      features: [
        "Yumuşak iç taban",
        "Günlük rahat kullanım",
        "Kolay kombinlenebilir",
        "Uzun süreli konfor"
      ]
    },
    {
      id: 5,
      name: "Sony WH-CH520",
      category: "Elektronik",
      color: "Siyah",
      price: 1499,
      type: "kablosuz kulaklık",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      description:
        "Günlük kullanım için dengeli ses kalitesi ve güçlü batarya ömrü sunan kablosuz kulaklık.",
      features: [
        "Kablosuz bağlantı",
        "Uzun pil ömrü",
        "Günlük kullanım",
        "Konforlu yapı"
      ]
    },
    {
      id: 6,
      name: "JBL Tune 760NC",
      category: "Elektronik",
      color: "Mavi",
      price: 1999,
      type: "kulaklık",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80",
      description:
        "Aktif gürültü engelleme desteğiyle dikkat çeken, hareketli kullanım için uygun bir model.",
      features: [
        "Gürültü engelleme",
        "Net ses performansı",
        "Şık tasarım",
        "Kablosuz kullanım"
      ]
    },
    {
      id: 7,
      name: "Zara Elegant Gift Set",
      category: "Hediye",
      color: "Krem",
      price: 899,
      type: "şık hediye",
      image:
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
      description:
        "Özel günlerde tercih edilebilecek estetik kutulu, zarif ve şık bir hediye seçeneği.",
      features: [
        "Özel günlere uygun",
        "Şık kutu tasarımı",
        "Estetik görünüm",
        "Hediye için ideal"
      ]
    },
    {
      id: 8,
      name: "Daniel Wellington Saat",
      category: "Aksesuar",
      color: "Siyah",
      price: 2199,
      type: "şık aksesuar",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
      description:
        "Minimal ve zarif görünümüyle özel akşam yemekleri ve şık kombinler için öne çıkan saat modeli.",
      features: [
        "Minimal tasarım",
        "Premium his",
        "Şık kombinler için uygun",
        "Hediye edilebilir ürün"
      ]
    },
    {
      id: 9,
      name: "Columbia Su Geçirmez Mont",
      category: "Giyim",
      color: "Siyah",
      price: 2799,
      type: "su geçirmez mont",
      image:
        "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
      description:
        "Yağışlı havalarda koruma sağlayan, şehir kullanımı için de modern görünüme sahip mont.",
      features: [
        "Su geçirmez dış yüzey",
        "Soğuk hava koruması",
        "Siyah renk",
        "Fonksiyonel kullanım"
      ]
    },
    {
      id: 10,
      name: "North Face Explorer Jacket",
      category: "Giyim",
      color: "Lacivert",
      price: 3299,
      type: "outdoor mont",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      description:
        "Outdoor ve günlük kullanım arasında denge kuran dayanıklı bir ceket modeli.",
      features: [
        "Dayanıklı materyal",
        "Şehir + outdoor uyumu",
        "Premium marka algısı",
        "Uzun ömürlü kullanım"
      ]
    },
    {
      id: 11,
      name: "Apple AirPods 3",
      category: "Elektronik",
      color: "Beyaz",
      price: 3999,
      type: "kablosuz kulaklık",
      image:
        "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=1200&q=80",
      description:
        "Apple ekosistemi kullananlar için güçlü bağlantı deneyimi ve yüksek kullanım kolaylığı sunar.",
      features: [
        "Kolay eşleşme",
        "Yüksek kullanım konforu",
        "Premium ses deneyimi",
        "Günlük kullanım için ideal"
      ]
    },
    {
      id: 12,
      name: "Massimo Dutti Leather Wallet",
      category: "Aksesuar",
      color: "Kahverengi",
      price: 1199,
      type: "hediye cüzdan",
      image:
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80",
      description:
        "Şık ve kullanışlı tasarımıyla özellikle özel günlerde tercih edilebilecek premium bir cüzdan.",
      features: [
        "Deri materyal",
        "Şık hediye alternatifi",
        "Kompakt kullanım",
        "Zarif görünüm"
      ]
    }
  ];