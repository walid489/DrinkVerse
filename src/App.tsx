import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ShoppingCart, CheckCircle, Bell, VolumeX, Volume2 } from "lucide-react";
import Lenis from "lenis";

// Types
import { Drink, CartItem, Review } from "./types";

// Static Setup Data
import { CATEGORIES, REALTTIME_DRINKS } from "./data";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PremiumShowcase from "./components/PremiumShowcase";
import CategoryFilters from "./components/CategoryFilters";
import ProductGrid from "./components/ProductGrid";
import ProductDetailsModal from "./components/ProductDetailsModal";
import CartDrawer from "./components/CartDrawer";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import PageLoader from "./components/PageLoader";
import ScrollProgressBar from "./components/ScrollProgressBar";
import BackToTop from "./components/BackToTop";
import AIHelpdesk from "./components/AIHelpdesk";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [drinks, setDrinks] = useState<Drink[]>(REALTTIME_DRINKS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeDetailsDrink, setActiveDetailsDrink] = useState<Drink | null>(null);
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("hero");

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize smooth scrolling with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      if (lenisRef.current) {
        lenisRef.current.raf(time);
      }
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scroll when loading screen is active
  useEffect(() => {
    if (lenisRef.current) {
      if (isLoading) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, [isLoading]);

  // Custom audio ambiance control (pure client simulation for design-inspired sites)
  const [isMuted, setIsMuted] = useState(true);

  // Temporary floating notifications stack
  const [notification, setNotification] = useState<string | null>(null);

  // Trigger temporary HUD notification
  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Scroll active section tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "featured", "categories", "why-choose-us", "testimonials"];
      const scrollPosition = window.scrollY + 200; // offset for nav height

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setActiveSection(sectionId);
    }
  };

  // Cart operations
  const handleAddToCart = (drink: Drink, customization = "Standard State") => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.drink.id === drink.id && item.selectedInfusion === customization
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [...prevCart, { drink, quantity: 1, selectedInfusion: customization }];
    });

    triggerNotification(`LOCKED [ ${drink.name} (with ${customization}) ] INTO VESSEL CORES`);
    
    // Auto-open cart briefly for high conversion feedback
    setTimeout(() => {
      setIsCartOpen(true);
    }, 400);
  };

  const handleUpdateQuantity = (drinkId: string, infusion: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.drink.id === drinkId && item.selectedInfusion === infusion) {
            const nextQty = item.quantity + change;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveItem = (drinkId: string, infusion: string) => {
    setCart((prevCart) => {
      return prevCart.filter((item) => !(item.drink.id === drinkId && item.selectedInfusion === infusion));
    });
    triggerNotification("REMOVED CONSTRUCT CORE FROM STORAGE");
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Dynamic user comments / rating feedback loop
  const handleSubmitReview = (drinkId: string, review: Review) => {
    setDrinks((prevDrinks) => {
      return prevDrinks.map((p) => {
        if (p.id === drinkId) {
          const updatedReviews = [review, ...p.reviews];
          // Recalculate dynamic stars averages
          const totalRating = updatedReviews.reduce((acc, r) => acc + r.rating, 0);
          const nextAvg = Number((totalRating / updatedReviews.length).toFixed(2));

          return {
            ...p,
            reviews: updatedReviews,
            rating: nextAvg,
            reviewsCount: updatedReviews.length,
          };
        }
        return p;
      });
    });

    // Also update active modal state drink so stats stay synchronized
    setActiveDetailsDrink((prev) => {
      if (!prev || prev.id !== drinkId) return prev;
      const updatedReviews = [review, ...prev.reviews];
      const totalRating = updatedReviews.reduce((acc, r) => acc + r.rating, 0);
      const nextAvg = Number((totalRating / updatedReviews.length).toFixed(2));

      return {
        ...prev,
        reviews: updatedReviews,
        rating: nextAvg,
        reviewsCount: updatedReviews.length,
      };
    });
  };

  // Derive item count metrics for Categories Component
  const drinksCountByCat = drinks.reduce((acc, drink) => {
    acc[drink.category] = (acc[drink.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Flagships subset (e.g. first 4 featured products) for the premium Hero panel
  const flagshipDrinks = drinks.filter((d) => d.isFeatured);

  return (
    <div className="relative min-h-screen text-gray-100 flex flex-col justify-between overflow-x-hidden" id="drinkverse-root">
      {/* Premium custom trailing cursor tracker */}
      <CustomCursor />
      
      {/* Background neon glows from Immersive UI design */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-cyan opacity-10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-neon-purple opacity-10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-[10%] w-[400px] h-[400px] bg-neon-pink opacity-[0.08] rounded-full blur-[130px] pointer-events-none z-0" />

      {/* Top HUD Floating Announcement Bar */}
      <div className="bg-[#a855f7]/10 border-b border-[#a855f7]/20 text-center py-2 relative z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2 font-mono text-[9px] uppercase tracking-widest text-purple-300">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>CYBER MONDAY: SECURE FORMULA "DRINKVERSE50" DISPENSING 50% CELLULAR DISCOUNTS!</span>
          <span className="hidden sm:inline-block h-4 w-[1px] bg-[#a855f7]/20 mx-2" />
          <span className="hidden sm:inline">WARP DISPATCH FREE FOR RECIPIENTS ON CODE: "COSMIC"</span>
        </div>
      </div>

      {/* Main interactive header Navigation */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* Temporary HUD overlay notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-[100] p-4 bg-black/90 border border-cyan-500/30 rounded-2xl flex items-center gap-3 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            id="toast-notification-hud"
          >
            <Bell className="w-4 h-4 text-cyan-400 animate-bounce" />
            <div className="flex flex-col text-left font-mono">
              <span className="text-[9px] text-cyan-500 font-bold tracking-widest uppercase">// STATS LINKED</span>
              <span className="text-[10px] text-white/90 mt-0.5">{notification}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Showcase System */}
      <Hero
        flagshipDrinks={flagshipDrinks}
        onAddToCart={(drink) => handleAddToCart(drink)}
        onOpenProductDetails={(drink) => setActiveDetailsDrink(drink)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Premium curation of high-design product formulas */}
      <PremiumShowcase
        onAddToCart={(drink) => handleAddToCart(drink)}
        onOpenProductDetails={(drink) => setActiveDetailsDrink(drink)}
      />

      {/* Filter system by categories */}
      <CategoryFilters
        categories={CATEGORIES}
        selectedCatId={selectedCatId}
        onSelectCatId={setSelectedCatId}
        drinksCountByCat={drinksCountByCat}
      />

      {/* Interactive Products grid & Search Feed */}
      <ProductGrid
        drinks={drinks}
        selectedCatId={selectedCatId}
        categories={CATEGORIES}
        onAddToCart={(drink) => handleAddToCart(drink)}
        onOpenProductDetails={(drink) => setActiveDetailsDrink(drink)}
      />

      {/* Biotechnical specifications stats section */}
      <WhyChooseUs />

      {/* Recipient Testimonial reviews block */}
      <Testimonials />

      {/* Registry subscription center */}
      <Newsletter />

      {/* Core brand corporate bottom footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Float Ambiance sound simulator block on bottom left */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <button
          onClick={() => {
            setIsMuted(!isMuted);
            triggerNotification(isMuted ? "VOLUME CONSOLE UNMUTED" : "VOLUME CONSOLE MUTED");
          }}
          className="flex items-center gap-2 p-3 rounded-full bg-black/80 hover:bg-black text-gray-400 hover:text-white border border-white/5 hover:border-white/10 shadow-2xl transition-all"
          id="audio-ambience-btn"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4" />
              <span className="font-mono text-[8px] uppercase tracking-wider font-bold">AMBIENT OFF</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-mono text-[8px] text-cyan-400 uppercase tracking-widest font-bold">AMBIENT ENERGETIC LAYER LIVE</span>
            </>
          )}
        </button>
      </div>

      {/* Product Information Dialog Component */}
      <AnimatePresence>
        {activeDetailsDrink && (
          <ProductDetailsModal
            drink={activeDetailsDrink}
            onClose={() => setActiveDetailsDrink(null)}
            onAddToCartWithCustom={(drink, custom) => {
              handleAddToCart(drink, custom);
              setActiveDetailsDrink(null);
            }}
            onSubmitReview={handleSubmitReview}
          />
        )}
      </AnimatePresence>

      {/* Fluid Receptacle SideDrawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Scroll Progress Bar at the top of viewport */}
      <ScrollProgressBar />

      {/* Futuristic Back To Top dynamic widget */}
      <BackToTop />

      {/* Core AI Helpdesk consulting chatbot */}
      <AIHelpdesk />

      {/* Cybernetic entry screen loader with AnimatePresence */}
      <AnimatePresence>
        {isLoading && (
          <PageLoader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
