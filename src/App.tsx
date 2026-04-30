import { motion, useScroll, useTransform } from "motion/react";
import { 
  MessageCircle, 
  Crown, 
  Scroll, 
  ShieldCheck, 
  MapPin, 
  Instagram, 
  Facebook, 
  ArrowLeft,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState, useRef } from "react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "جلابية السفير - قطن سويسري",
    price: 1500,
    category: "المجموعة الملكية",
    image: "https://images.unsplash.com/photo-1621335300347-1c553d9e84dc?auto=format&fit=crop&q=80&w=1200",
    description: "أرقى أنواع القطن السويسري المعالج، منسوج بدقة متناهية ليعطي ملمساً حريرياً ووقاراً لا يضاهى."
  },
  {
    id: 2,
    name: "جلابية الكتان الإيطالي",
    price: 1100,
    category: "مجموعة الصيف",
    image: "https://images.unsplash.com/photo-1594932224036-9c67ee34261e?auto=format&fit=crop&q=80&w=1200",
    description: "كتان إيطالي فاخر يسمح بمرور الهواء، مثالي للأجواء الحارة مع الحفاظ على الأناقة الكاملة."
  },
  {
    id: 3,
    name: "جلابية الوقار - حرير طبيعي",
    price: 2800,
    category: "المناسبات الخاصة",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=1200",
    description: "خيوط الحرير السوداني المقصب يدوياً، لمسة من الفخامة التي تليق بمناسباتكم السعيدة."
  },
  {
    id: 4,
    name: "إصدار التراث - تطريز يدوي",
    price: 1350,
    category: "المجموعة التراثية",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    description: "نقوش تقليدية تحكي تاريخنا العريق، مطرزة يدوياً بخيوط ذهبية نهارية."
  },
  {
    id: 5,
    name: "جلابية الفخامة - كلاسيك",
    price: 1250,
    category: "المجموعة الملكية",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=1200",
    description: "التصميم السوداني الأصيل الذي يجمع بين البساطة والرقي في آن واحد."
  },
  {
    id: 6,
    name: "جلابية النخبة - إصدار محدود",
    price: 1900,
    category: "المجموعة الملكية",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=1200",
    description: "قطعة فنية فريدة من نوعها، أنتجت بكميات محدودة جداً لأصحاب الذوق الخاص."
  },
];

const WHATSAPP_NUMBER = "+201000000000";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const categories = ["الكل", "المجموعة الملكية", "مجموعة الصيف", "المناسبات الخاصة"];

  const filteredProducts = activeCategory === "الكل" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleWhatsAppOrder = (productName: string) => {
    const message = `أهلاً "سواري جلابية"، أود الاستفسار عن طلب: ${productName}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-brand-linen linen-texture relative overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-2xl border-b border-brand-gold-rich/10 px-8 py-6 flex justify-between items-center transition-all duration-500">
        <div className="flex items-center gap-3">
          <Crown className="w-8 h-8 text-brand-gold-rich" />
          <h1 className="font-serif text-3xl font-black tracking-tighter text-brand-charcoal">سواري</h1>
        </div>
        
        <div className="hidden lg:flex gap-12 text-sm font-bold text-brand-charcoal/40 tracking-[0.2em] uppercase">
          {["home", "collection", "craftsmanship", "contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item}`} 
              className="hover:text-brand-gold-rich transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-brand-gold-rich group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => handleWhatsAppOrder("استفسار عام")}
            className="hidden md:flex items-center gap-2 bg-brand-charcoal text-white px-8 py-3 rounded-full text-xs font-black hover:bg-brand-gold-rich transition-all duration-500 shadow-xl shadow-brand-charcoal/10"
          >
            تواصل VIP
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-brand-charcoal">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-charcoal">
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Fabric Detail"
            className="w-full h-full object-cover opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-charcoal" />
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-10 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold-rich" />
              <span className="text-brand-gold-light tracking-[0.5em] text-xs font-bold uppercase">التميز في كل خيط</span>
              <span className="h-px w-12 bg-brand-gold-rich" />
            </div>
            <h2 className="text-8xl md:text-[14rem] font-serif font-black text-white leading-none tracking-tighter mix-blend-overlay">
              Sawari
            </h2>
            <p className="text-2xl md:text-4xl font-serif text-brand-linen/80 max-w-4xl mx-auto leading-relaxed font-light italic">
              "فخامة تلامس السماء، من قلب الجلابية السودانية الأصيلة"
            </p>
            <div className="pt-12 flex flex-col sm:flex-row justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-brand-gold-rich text-brand-charcoal px-12 py-6 rounded-full font-black text-lg shadow-2xl shadow-brand-gold-rich/30 hover:bg-white transition-all duration-500"
              >
                استكشف الدار
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-12 flex flex-col gap-6 text-brand-gold-rich/40 text-xs font-bold tracking-widest hidden md:flex">
          <span className="rotate-90 origin-left">AUTHENTIC</span>
          <span className="rotate-90 origin-left">ROYAL</span>
          <span className="rotate-90 origin-left">SUDANESE</span>
        </div>
      </section>

      {/* Featured Fabric Section */}
      <section id="craftsmanship" className="py-40 bg-white relative overflow-hidden">
        <div className="luxury-pattern absolute inset-0 pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-tl-[10rem] rounded-br-[10rem] overflow-hidden luxury-border transform -rotate-3 hover:rotate-0 transition-transform duration-1000">
                <img 
                  src="https://images.unsplash.com/photo-1590736704728-f4730bb3c370?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fabric Detail"
                  className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[3s]"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-charcoal text-white p-12 rounded-[3rem] shadow-3xl max-w-xs border border-brand-gold-rich/30">
                <ShieldCheck className="w-12 h-12 text-brand-gold-rich mb-6" />
                <h4 className="text-2xl font-serif font-bold mb-4 whitespace-nowrap">جودة السويسرية</h4>
                <p className="text-sm text-brand-linen/50 leading-relaxed font-light">نستخدم فقط أجود أقطار العالم، المنسوجة خصيصاً لدار سواري لتناسب المناخ والمظهر السوداني.</p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-brand-gold-rich font-bold tracking-[0.3em] text-sm uppercase">The Craft</span>
                <h3 className="text-6xl md:text-7xl font-serif font-bold text-brand-charcoal leading-tight">حيث يلتقي التراث <br /> بالإتقان.</h3>
              </div>
              <p className="text-xl text-brand-charcoal/60 leading-relaxed font-light">
                منذ ربع قرن، ونحن نسعى للكمال في كل تفصيلة. من اختيار الغرزة إلى دقة التطريز اليدوي، نؤمن بأن الجلابية هي مرآة الرجل، لذا نعامل كل قطعة كأنها إرث لعقود قادمة.
              </p>
              <div className="grid grid-cols-2 gap-12 border-t border-brand-charcoal/5 pt-12">
                <div className="space-y-2">
                  <Star className="text-brand-gold-rich mb-2" />
                  <h5 className="font-bold text-brand-charcoal">خياطة VIP</h5>
                  <p className="text-xs text-brand-charcoal/40 font-medium">خدمة تفصيل خاصة تليق بكبار الشخصيات.</p>
                </div>
                <div className="space-y-2">
                  <Scroll className="text-brand-gold-rich mb-2" />
                  <h5 className="font-bold text-brand-charcoal">شهادة أصالة</h5>
                  <p className="text-xs text-brand-charcoal/40 font-medium">كل قطعة تحمل ختم دار سواري للجودة.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-40 bg-brand-linen">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
            <div className="space-y-6">
              <h2 className="text-7xl font-serif font-bold text-brand-charcoal leading-none">متحف الأزياء</h2>
              <p className="text-brand-charcoal/40 text-sm tracking-[0.4em] uppercase font-bold tracking-tighter">Collection 2026 • Royal Series</p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full text-xs font-black transition-all duration-500 tracking-widest uppercase ${
                    activeCategory === cat 
                      ? "bg-brand-gold-rich text-white shadow-xl shadow-brand-gold-rich/20" 
                      : "bg-white text-brand-charcoal/40 hover:text-brand-gold-rich hover:bg-brand-linen border border-brand-charcoal/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative overflow-hidden mb-10 rounded-sm bg-white luxury-border group-hover:shadow-[0_45px_90px_rgba(212,175,55,0.15)] transition-all duration-700">
                  <div className="aspect-[2/3] overflow-hidden bg-brand-linen">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="absolute top-6 left-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-brand-gold-rich hover:text-white transition-colors cursor-pointer">
                      <Star className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center p-16 text-center transform translate-y-10 group-hover:translate-y-0">
                    <button 
                      onClick={() => handleWhatsAppOrder(product.name)}
                      className="bg-white text-brand-charcoal px-10 py-5 rounded-full font-black text-sm hover:bg-brand-gold-rich hover:text-white transition-all duration-500 shadow-2xl"
                    >
                      اطلب النسخة الملكية
                    </button>
                    <p className="mt-8 text-brand-linen/80 text-sm font-light leading-relaxed">{product.description}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-3xl font-serif font-bold text-brand-charcoal group-hover:text-brand-gold-rich transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-brand-gold-rich font-serif text-2xl font-black">{product.price}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-bold text-brand-charcoal/20 uppercase tracking-[0.3em] pb-4 border-b border-brand-charcoal/5">
                      <span>Ref: SWR-00{product.id}</span>
                      <span>•</span>
                      <span>{product.category}</span>
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-60 bg-brand-charcoal relative text-center overflow-hidden">
        <div className="ornament-divider absolute top-0" />
        <div className="luxury-pattern absolute inset-0" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="container mx-auto px-6 relative z-10 space-y-12"
        >
          <Crown className="w-16 h-16 text-brand-gold-rich mx-auto" />
          <h2 className="text-5xl md:text-8xl font-serif font-bold text-brand-linen italic max-w-6xl mx-auto leading-tight">
            "نحن لا نبيع الجلابيات، نحن نحيك الهيبة السودانية."
          </h2>
          <p className="text-brand-gold-light font-bold text-xl tracking-[0.5em] uppercase">الدار الكبيرة للفخامة الأصلية</p>
        </motion.div>
        <div className="ornament-divider absolute bottom-0" />
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-white py-40 relative">
        <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto space-y-20">
                <div className="space-y-8">
                    <h2 className="text-5xl md:text-8xl font-serif font-black text-brand-charcoal">كن دائماً في القمة</h2>
                    <p className="text-brand-charcoal/40 text-xl font-light">تواصل معنا عبر الواتساب للحصول على استشارة خاصة واختيار ما يناسب قامتك.</p>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-20">
                    <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold-rich">صالة العرض الأولى</span>
                        <p className="text-2xl font-serif text-brand-charcoal">الخرطوم - شارع الستين</p>
                    </div>
                    <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold-rich">صالة العرض الثانية</span>
                        <p className="text-2xl font-serif text-brand-charcoal">القاهرة - منطقة المهندسين</p>
                    </div>
                </div>

                <div className="flex justify-center gap-12 pt-10">
                    <a href="#" className="w-16 h-16 rounded-full border border-brand-charcoal/5 flex items-center justify-center hover:bg-brand-gold-rich hover:border-brand-gold-rich hover:text-white transition-all duration-500">
                        <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="w-16 h-16 rounded-full border border-brand-charcoal/5 flex items-center justify-center hover:bg-brand-gold-rich hover:border-brand-gold-rich hover:text-white transition-all duration-500">
                        <Facebook className="w-6 h-6" />
                    </a>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`} className="w-16 h-16 rounded-full border border-brand-charcoal/5 flex items-center justify-center hover:bg-brand-gold-rich hover:border-brand-gold-rich hover:text-white transition-all duration-500">
                        <MessageCircle className="w-6 h-6" />
                    </a>
                </div>

                <div className="pt-20 border-t border-brand-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex items-center gap-2">
                        <Crown className="w-5 h-5 text-brand-gold-rich" />
                        <span className="font-bold text-brand-charcoal text-sm uppercase tracking-widest font-serif">Sawari Royal Collection</span>
                    </div>
                    <p className="text-xs font-bold text-brand-charcoal/30 tracking-[0.5em] uppercase">&copy; {new Date().getFullYear()} Luxury Tailoring House</p>
                    <div className="flex gap-10 text-xs font-bold text-brand-gold-rich">
                        <a href="#" className="hover:text-brand-charcoal transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-charcoal transition-colors">Term & Conditions</a>
                    </div>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
