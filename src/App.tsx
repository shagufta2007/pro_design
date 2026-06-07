import React, { useState, useEffect, useRef } from 'react';
import { 
  Palette, 
  Layout, 
  Share2, 
  Monitor, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Mail, 
  Instagram, 
  Linkedin, 
  Twitter,
  Target,
  BarChart3,
  Search,
  Zap,
  MessageSquare,
  Globe,
  Users,
  Clock,
  Star,
  DollarSign,
  BookOpen,
  HelpCircle,
  Send,
  Award,
  TrendingUp,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
          <Palette className="text-black w-10 h-10" />
        </div>
        <span className="font-sans font-bold text-4xl tracking-tight text-white">DesignPro</span>
      </motion.div>
      <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="w-full h-full bg-emerald-500"
        />
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-zinc-500 mt-4 text-sm font-medium uppercase tracking-widest"
      >
        Loading Creative Experience...
      </motion.p>
    </motion.div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);

    const updateHoverables = () => {
      const hoverables = document.querySelectorAll(
        "a, button, input, select, textarea, .group, [role='button']"
      );

      hoverables.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    updateHoverables();

    const observer = new MutationObserver(updateHoverables);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-emerald-500 pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        backgroundColor: isHovering
          ? "rgba(16, 185, 129, 0.25)"
          : "transparent",
        borderColor: isHovering
          ? "rgb(16, 185, 129)"
          : "rgb(16, 185, 129)",
      }}
      transition={{
        type: "spring",
        damping: 30,
        stiffness: 300,
        mass: 0.5,
      }}
    />
  );
};



const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
          <Palette className="text-white w-6 h-6" />
        </div>
        <span className="font-sans font-bold text-xl tracking-tight"><a href="#home"> DesignPro</a></span>
      </div>
      <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-600">
        <a href="#about" className="hover:text-black transition-colors">About</a>
        <a href="#services" className="hover:text-black transition-colors">Services</a>
        <a href="#portfolio" className="hover:text-black transition-colors">Portfolio</a>
        <a href="#process" className="hover:text-black transition-colors">Process</a>
        <a href="#pricing" className="hover:text-black transition-colors">Pricing</a>
        <a href="#blog" className="hover:text-black transition-colors">Blog</a>
        <a href="#strategy" className="hover:text-black transition-colors text-emerald-600 font-semibold">Marketing Strategy</a>
        <a href="#contact" className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-zinc-800 transition-all">Get a Quote</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-6" id="home">
    <div className="max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
          Available for New Projects • Global Delivery
        </span>
        <h1 className="text-6xl md:text-8xl font-sans font-bold tracking-tight leading-[0.9] mb-8">
          Design That <span className="text-zinc-400">Drives Growth</span> & Defines Identity.
        </h1>
        <p className="text-xl text-zinc-600 mb-10 leading-relaxed max-w-2xl">
          Professional freelance graphic design for startups and entrepreneurs. 
          High-quality branding, UI/UX, and social media graphics delivered at speed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="bg-black text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-black/10">
            Get Your Free Quote <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#portfolio" className="border border-zinc-200 px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-zinc-50 transition-colors">
            See Portfolio Now
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const TrustBar = () => (
  <section className="py-12 border-y border-zinc-100 bg-zinc-50/50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-wrap justify-between items-center gap-8 opacity-50 grayscale">
        <div className="flex items-center gap-2 font-bold text-xl"><Zap className="w-6 h-6" /> TECHFLOW</div>
        <div className="flex items-center gap-2 font-bold text-xl"><ShieldCheck className="w-6 h-6" /> SECURELY</div>
        <div className="flex items-center gap-2 font-bold text-xl"><Award className="w-6 h-6" /> CREATIVE CO.</div>
        <div className="flex items-center gap-2 font-bold text-xl"><TrendingUp className="w-6 h-6" /> GROWTHLY</div>
        <div className="flex items-center gap-2 font-bold text-xl"><Globe className="w-6 h-6" /> GLOBAL HUB</div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="relative">
        <div className="aspect-square rounded-[3rem] overflow-hidden">
          <img 
            src="/DesignerPortrait.jpg" 
            alt="Designer Portrait" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-zinc-100 hidden md:block">
          <div className="text-4xl font-bold mb-1">8+</div>
          <div className="text-zinc-500 text-sm font-medium">Years of Creative<br/>Experience</div>
        </div>
      </div>
      <div>
        <h2 className="text-4xl font-bold tracking-tight mb-6">Modern Design for Modern Businesses</h2>
        <p className="text-zinc-600 text-lg leading-relaxed mb-8">
          I'm a freelance graphic designer specializing in helping startups and entrepreneurs build 
          trustworthy and attractive brands. Based in Pakistan and working globally, I combine 
          creative flair with strategic thinking to deliver designs that don't just look good—they perform.
        </p>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5" />
            <span className="font-medium">Fast Delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5" />
            <span className="font-medium">Unlimited Revisions</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5" />
            <span className="font-medium">Direct Communication</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5" />
            <span className="font-medium">Source Files Included</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    { icon: Palette, title: "Logo Design", desc: "Unique, memorable logos that define your brand's core identity." },
    { icon: Layout, title: "Branding & Identity", desc: "Comprehensive visual systems including typography, color, and voice." },
    { icon: Share2, title: "Social Media Graphics", desc: "Engaging content designed to stop the scroll and grow your following." },
    { icon: Monitor, title: "UI/UX Design", desc: "Intuitive digital interfaces that convert visitors into loyal customers." },
    { icon: FileText, title: "Poster & Flyer Design", desc: "Eye-catching print materials for events, promotions, and marketing." }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Our Services</h2>
          <p className="text-zinc-500 max-w-xl text-lg">Specialized design solutions tailored for modern businesses.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center mb-6">
                <s.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "EcoVibe Branding", category: "Identity", img: "/Ecovibebranding1.jpg" },
    { title: "TechFlow UI", category: "UI/UX", img: "/TechFlowUI.jpg" },
    { title: "Social Growth Pack", category: "Social Media", img: "/SocialGrowthPack.jpg" },
    { title: "Modernist Posters", category: "Print", img: "/ModernistPosters.jpg" }
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">Selected Works</h2>
            <p className="text-zinc-500 text-lg">A glimpse into recent successful collaborations.</p>
          </div>
          <button className="hidden md:block text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1">View All Projects</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((p, i) => (
            <motion.div key={i} className="group cursor-pointer">
              <div className="overflow-hidden rounded-3xl aspect-[4/3] mb-6">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">{p.category}</p>
                  <h3 className="text-2xl font-bold">{p.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Discovery", desc: "We discuss your goals, audience, and vision to build a solid foundation." },
    { title: "Strategy", desc: "Developing a creative roadmap and moodboards to align on direction." },
    { title: "Design", desc: "Crafting high-fidelity concepts and refining them based on your feedback." },
    { title: "Delivery", desc: "Finalizing all assets and providing source files ready for launch." }
  ];

  return (
    <section id="process" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Our Creative Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="relative">
              <div className="text-6xl font-bold text-white/10 mb-6">{i + 1}</div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-6 text-white/20">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sarah Jenkins", role: "CEO, TechFlow", text: "DesignPro transformed our brand identity. The logo is iconic and the social media templates have doubled our engagement." },
    { name: "Ahmed Khan", role: "Founder, EcoVibe", text: "Incredible attention to detail and very fast delivery. The best freelance designer I've worked with in Pakistan." },
    { name: "Michael Chen", role: "Marketing Director", text: "Professional, creative, and easy to communicate with. They really understood our vision for the UI/UX design." }
  ];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">What Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm italic">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />)}
              </div>
              <p className="text-zinc-600 mb-8 leading-relaxed">"{r.text}"</p>
              <div>
                <div className="font-bold text-black">{r.name}</div>
                <div className="text-zinc-400 text-sm">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: "Starter", price: "299", features: ["Logo Design", "Business Card", "Social Media Kit", "2 Revisions"] },
    { name: "Professional", price: "599", features: ["Full Branding", "Brand Guidelines", "UI/UX Design", "Unlimited Revisions"], popular: true },
    { name: "Enterprise", price: "999", features: ["Custom Strategy", "Full Digital Identity", "Marketing Assets", "Priority Support"] }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Simple, Transparent Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] border ${p.popular ? 'bg-black text-white border-black shadow-2xl scale-105' : 'bg-white border-zinc-100'}`}>
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${p.price}</span>
                  <span className={p.popular ? 'text-zinc-400' : 'text-zinc-400'}>/project</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${p.popular ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-100 text-black hover:bg-zinc-200'}`}>
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "How long does a logo design take?", a: "Typically 3-5 business days for the initial concepts." },
    { q: "Do you provide source files?", a: "Yes, all packages include high-resolution source files (AI, EPS, SVG)." },
    { q: "Can we work on a monthly retainer?", a: "Absolutely! I offer retainer packages for ongoing design needs." }
  ];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-100">
              <h3 className="font-bold mb-2 flex justify-between items-center">
                {f.q} <ChevronDown className="w-4 h-4 text-zinc-400" />
              </h3>
              <p className="text-zinc-500 text-sm">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    { title: "Why Branding Matters for Startups", date: "Mar 15, 2026", img: "/BrandingMattersforStartups.jpg" },
    { title: "5 Trends in UI/UX for 2026", date: "Mar 10, 2026", img: "/TrendsinUIux.jpg" },
    { title: "How to Choose the Right Colors", date: "Mar 05, 2026", img: "/HowtoChoosetheRightColors1.jpg" }
  ];

  return (
    <section id="blog" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16">Latest from the Blog</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="rounded-3xl overflow-hidden aspect-video mb-6">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              </div>
              <div className="text-zinc-400 text-xs font-bold uppercase mb-2">{p.date}</div>
              <h3 className="text-xl font-bold group-hover:text-emerald-600 transition-colors">{p.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MarketingStrategy = () => {
  const [activeTab, setActiveTab] = useState('ads');

  const strategy = {
    headlines: [
      "Professional Logo Design - Start Your Brand Today",
      "Get High-Impact Branding for Your Small Business",
      "Expert Graphic Designer - Fast Delivery & Quality",
      "Boost Your Social Media with Stunning Graphics",
      "Custom UI/UX Design - Convert Visitors to Clients"
    ],
    descriptions: [
      "Elevate your brand with professional logo and identity design. Fast turnaround and unlimited revisions. Get your free quote today!",
      "Stand out from the competition with custom social media graphics and branding. Trusted by 100+ startups. See our portfolio now.",
      "Professional graphic design services tailored for entrepreneurs. From logos to UI/UX, we bring your vision to life. Contact us today.",
      "Transform your business identity with expert branding. High-quality designs that drive results and growth. Get a free consultation.",
      "Need a stunning poster or flyer? Our creative designs capture attention and deliver your message effectively. Order your design now."
    ],
    targeting: {
      locations: ["Pakistan", "United Arab Emirates", "United Kingdom", "United States", "Global (English Speaking)"],
      interests: ["Small Business Owners", "Startups", "Digital Marketing", "Branding", "Entrepreneurship", "Social Media Marketing"],
      demographics: ["Age: 22-55", "Gender: All", "Language: English, Urdu"]
    },
    seo: [
      "Freelance graphic designer Pakistan",
      "Logo design services for startups",
      "Affordable branding agency",
      "Social media content design",
      "UI/UX designer for hire",
      "Professional poster design"
    ]
  };

  return (
    <section id="strategy" className="py-24 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/20">
              <Zap className="w-3 h-3" /> AI Marketing Expert
            </div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">Google Ads & Growth Strategy</h2>
            <p className="text-zinc-400 text-lg mb-8">
              A data-driven roadmap to promote your services and maximize conversions using Google AI.
            </p>
            
            <div className="space-y-2">
              {[
                { id: 'ads', label: 'Ad Copy', icon: MessageSquare },
                { id: 'targeting', label: 'Targeting', icon: Target },
                { id: 'optimization', label: 'Optimization', icon: BarChart3 },
                { id: 'seo', label: 'SEO Keywords', icon: Search }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all ${
                    activeTab === tab.id ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:bg-white/5'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3 bg-zinc-800/50 rounded-3xl p-8 border border-white/5 min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeTab === 'ads' && (
                <motion.div
                  key="ads"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Top Headlines</h4>
                    <div className="space-y-3">
                      {strategy.headlines.map((h, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-zinc-200">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Ad Descriptions</h4>
                    <div className="space-y-3">
                      {strategy.descriptions.map((d, i) => (
                        <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5">
                          <p className="text-zinc-300 text-sm leading-relaxed">{d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'targeting' && (
                <motion.div
                  key="targeting"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 mb-4 text-emerald-400">
                        <Globe className="w-5 h-5" />
                        <h4 className="font-bold">Locations</h4>
                      </div>
                      <ul className="space-y-2 text-zinc-400 text-sm">
                        {strategy.targeting.locations.map((l, i) => <li key={i}>• {l}</li>)}
                      </ul>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 mb-4 text-emerald-400">
                        <Target className="w-5 h-5" />
                        <h4 className="font-bold">Interests</h4>
                      </div>
                      <ul className="space-y-2 text-zinc-400 text-sm">
                        {strategy.targeting.interests.map((it, i) => <li key={i}>• {it}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="bg-emerald-500/10 p-6 rounded-2xl border border-emerald-500/20">
                    <h4 className="font-bold text-emerald-400 mb-2">Remarketing Ideas</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      1. <strong>Dynamic Remarketing:</strong> Show specific portfolio items visitors viewed.<br/>
                      2. <strong>Customer Match:</strong> Target lookalikes of your existing high-value clients.<br/>
                      3. <strong>Video Action:</strong> Run YouTube ads targeting users who recently searched for "branding services".
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'optimization' && (
                <motion.div
                  key="optimization"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <h4 className="font-bold text-emerald-400 mb-4">Budget & Bidding Strategy</h4>
                    <div className="space-y-4 text-sm text-zinc-300">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">1</div>
                        <p><strong>Bidding:</strong> Use "Maximize Conversions" or "Target CPA" to let Google AI optimize for leads rather than just clicks.</p>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">2</div>
                        <p><strong>Budget:</strong> Start with $10-20/day to gather data, then scale based on the campaigns with the lowest Cost Per Lead.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                    <h4 className="font-bold text-emerald-400 mb-4">Landing Page Improvements</h4>
                    <ul className="space-y-3 text-sm text-zinc-300">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                        <span>Add a "Free Brand Audit" lead magnet to capture emails.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                        <span>Place a clear CTA button above the fold (Hero section).</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" />
                        <span>Include video testimonials or a "Process" video to build trust.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === 'seo' && (
                <motion.div
                  key="seo"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Organic Search Keywords</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {strategy.seo.map((k, i) => (
                      <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-colors">
                        <span className="text-zinc-200">{k}</span>
                        <Search className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 p-6 bg-zinc-900 rounded-2xl border border-white/5">
                    <p className="text-zinc-400 text-sm italic">
                      "Focus on long-tail keywords like 'logo designer for tech startups in Pakistan' to capture high-intent traffic with lower competition."
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => (
  <section className="py-24 bg-emerald-500">
    <div className="max-w-7xl mx-auto px-6 text-center text-white">
      <h2 className="text-4xl font-bold mb-6">Get Design Tips & Insights</h2>
      <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">Join 5,000+ entrepreneurs getting weekly advice on branding and marketing.</p>
      <form className="max-w-md mx-auto flex gap-4">
        <input type="email" placeholder="Email Address" className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all" />
        <button className="bg-white text-emerald-600 font-bold px-8 py-4 rounded-2xl hover:bg-zinc-100 transition-all flex items-center gap-2">
          Join <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-black rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[120px] -mr-48 -mt-48"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-bold tracking-tight mb-8">Ready to start your brand journey?</h2>
            <p className="text-zinc-400 text-xl mb-12 leading-relaxed">
              Fill out the form or reach out directly. We'll get back to you within 24 hours with a custom quote.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-lg">hello@designpro.com</span>
              </div>
              <div className="flex gap-4">
                {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors" />
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors appearance-none">
              <option className="bg-zinc-900">Select Service</option>
              <option className="bg-zinc-900">Logo Design</option>
              <option className="bg-zinc-900">Branding</option>
              <option className="bg-zinc-900">Social Media</option>
              <option className="bg-zinc-900">UI/UX Design</option>
            </select>
            <textarea placeholder="Tell us about your project" rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 transition-colors"></textarea>
            <button className="w-full bg-white text-black font-bold py-5 rounded-2xl hover:bg-zinc-200 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-zinc-100">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <Palette className="text-white w-5 h-5" />
        </div>
        <span className="font-sans font-bold text-lg tracking-tight">DesignPro</span>
      </div>
      <p className="text-zinc-400 text-sm">© 2026 DesignPro Freelance. All rights reserved. | Develope by PSR Developer Agency</p>
      <div className="flex gap-6 text-sm font-medium text-zinc-600">
        <a href="#" className="hover:text-black">Privacy Policy</a>
        <a href="#" className="hover:text-black">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-emerald-100 selection:text-emerald-900 cursor-none">
      <AnimatePresence>
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>
      
      {!loading && <CustomCursor />}
      
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Blog />
        <MarketingStrategy />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
