import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin, 
  InfoWindow, 
  useAdvancedMarkerRef 
} from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Zap, 
  Users, 
  Scale, 
  Heart, 
  Calendar, 
  MapPin, 
  Phone, 
  Instagram, 
  MessageCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Star,
  CheckCircle2,
  Waves,
  Bike,
  Activity,
  Target
} from 'lucide-react';

// Ovi's Fitness Club Details
const BUSINESS_NAME = "Ovi's Fitness Club";
const LOCATION_COORD = { lat: 33.9575, lng: 74.8328 }; // Approximate Nowgam Srinagar
const MAP_ID = 'OVIS_FITNESS_MAP';
const CONTACT_NUMBER = "+91 9149800778";
const INSTAGRAM_HANDLE = "@ovi_fitness_hub";
const MAP_URL = "https://maps.app.goo.gl/JETVNZWMvHXN8PPc7";

const API_KEY =
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          x: [0, 150, -50, 0],
          y: [0, -50, 100, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vh] bg-neon/10 blur-[120px] rounded-full"
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.5, 1.2],
          x: [0, -150, 50, 0],
          y: [0, 150, -100, 0],
          rotate: [360, 180, 0]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vh] bg-purple-600/10 blur-[120px] rounded-full"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.8, 1],
          x: [0, 50, -50, 0],
          y: [0, -150, 50, 0],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-[40%] w-[40vw] h-[40vh] bg-blue-600/10 blur-[100px] rounded-full"
      />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 contrast-150 brightness-100 mix-blend-overlay"></div>
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a 
      href={`https://wa.me/${CONTACT_NUMBER.replace(/\D/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold whitespace-nowrap">
        Enquire Now
      </span>
    </a>
  );
}

const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-[11px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-neon transition-colors"
  >
    {children}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-neon selection:text-black">
      <BackgroundAnimation />
      <WhatsAppButton />

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 flex justify-between items-center ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="flex items-center gap-3">
          <div className="bg-neon text-black p-1.5 rounded-sm font-black text-xl italic leading-none">O</div>
          <span className="font-display font-black text-xl tracking-tighter uppercase italic">Ovi's <span className="text-neon">Fitness</span> Club</span>
        </div>
        
        <div className="hidden lg:flex gap-8 items-center">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#programs">Programs</NavLink>
          <NavLink href="#trainers">Trainers</NavLink>
          <NavLink href="#membership">Membership</NavLink>
          <NavLink href="#transformation">Transformation</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <a href={`https://wa.me/${CONTACT_NUMBER.replace(/\D/g, '')}`} className="bg-neon text-black px-6 py-2 rounded-full font-bold text-[11px] uppercase tracking-wider hover:scale-105 transition-transform">Join Now</a>
        </div>

        <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(true)}>
          <Menu className="w-6 h-6 text-neon" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black p-8 flex flex-col gap-8 text-2xl font-bold uppercase italic tracking-tighter"
          >
            <div className="flex justify-between items-center mb-8">
               <span className="text-neon">Menu</span>
               <button onClick={() => setIsMenuOpen(false)}><X className="w-8 h-8" /></button>
            </div>
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#programs" onClick={() => setIsMenuOpen(false)}>Programs</a>
            <a href="#membership" onClick={() => setIsMenuOpen(false)}>Membership</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4">
               <p className="text-sm font-normal normal-case text-gray-500">Transform your life today.</p>
               <a href={`tel:${CONTACT_NUMBER}`} className="flex items-center gap-2 text-neon"><Phone className="w-5 h-5" /> {CONTACT_NUMBER}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero Background" 
            className="w-full h-full object-cover filter brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-neon/10 text-neon px-4 py-1.5 rounded-full text-[10px] uppercase font-black tracking-[0.3em] border border-neon/30 mb-8 italic">
              Premium Unisex Fitness Club
            </span>
            <h1 className="text-6xl md:text-9xl font-display font-black leading-none tracking-tighter uppercase italic mb-8">
              Transform Your <span className="text-neon">Body</span>.<br />
              <span className="text-transparent border-t-2 border-neon/50">Transform Your Mind.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-xl font-light mb-12">
              Step into Srinagar's most premium fitness destination. We don't just build bodies; we build discipline, confidence, and power.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-neon text-black px-10 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] transition-all flex items-center justify-center gap-2">
                Join the Club <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white/5 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
                Membership Plans
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neon"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <div className="inline-block px-3 py-1 bg-neon text-black text-[10px] font-black uppercase tracking-widest italic rounded">The Culture</div>
          <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter italic italic">Beyond Just <br/><span className="text-neon">A Gym.</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed font-light italic">
            Ovi’s Fitness Club is not just a gym. It’s a sanctuary where discipline, confidence, and transformation are forged. Located in the heart of Srinagar, we bring world-class equipment and professional guidance to help you reach your peak potential.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-8">
            {[
              { label: "Elite Equipment", desc: "Global standards" },
              { label: "Expert Coaches", desc: "Personalized guidance" },
              { label: "Unisex Spaces", desc: "Inclusive environment" },
              { label: "Mental Strength", desc: "Transformation focus" }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                 <div className="w-1.5 h-12 bg-neon rounded-full" />
                 <div>
                    <h4 className="font-bold uppercase tracking-tight">{feature.label}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{feature.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative group">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070" 
              className="w-full h-full object-cover filter brightness-75 group-hover:scale-110 group-hover:brightness-100 transition-all duration-1000" 
              alt="Gym Interior"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-neon p-8 rounded-3xl text-black flex flex-col items-center">
             <span className="text-4xl font-black italic">4.3</span>
             <div className="flex text-black mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 fill-current ${i === 4 ? 'opacity-30' : ''}`} />)}
             </div>
             <p className="text-[10px] font-black uppercase tracking-tighter mt-2">Member Rating</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="programs" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-5xl md:text-8xl font-display font-black uppercase italic tracking-tighter mb-4">Elite <span className="text-neon">Programs</span></h2>
             <p className="text-gray-500 uppercase tracking-[0.3em] text-xs font-bold">Choose your path to power</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Gym", icon: <Dumbbell />, desc: "State-of-the-art open gym access with premium equipment.", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80" },
              { title: "Kickboxing", icon: <Target />, desc: "High-energy combat sessions for self-defense and agility.", img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80" },
              { title: "Crossfit", icon: <Activity />, desc: "Functional high-intensity workouts for total body power.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" },
              { title: "Personal Training", icon: <Users />, desc: "One-on-one expert guidance customized for your goals.", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80" },
              { title: "Aquatics", icon: <Waves />, desc: "Therapeutic and high-resistance pool-based fitness sessions.", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80" },
              { title: "Weight training", icon: <Dumbbell />, desc: "Hypertrophy and strength-focused professional routines.", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80" },
              { title: "Cycling", icon: <Bike />, desc: "High-octane indoor cycling for cardiovascular endurance.", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80" }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-neon hover:shadow-[0_0_40px_rgba(204,255,0,0.15)] transition-all group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={service.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={service.title} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 w-12 h-12 bg-black/50 backdrop-blur-md text-neon rounded-xl flex items-center justify-center group-hover:bg-neon group-hover:text-black transition-all">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-display font-black italic uppercase mb-4 tracking-tight">{service.title}</h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed mb-6 italic">{service.desc}</p>
                  <div className="text-neon opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                    Explore Program <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-5xl md:text-8xl font-display font-black uppercase italic tracking-tighter mb-4">Elite <span className="text-neon">Command</span></h2>
             <p className="text-gray-500 uppercase tracking-[0.3em] text-xs font-bold">Guided by the best in Kashmir</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "Ovi", Role: "Founder & Head Coach", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" },
              { name: "Irfan", Role: "Strength Specialist", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80" },
              { name: "Zaid", Role: "Crossfit Expert", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80" }
            ].map((trainer, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="group relative"
              >
                <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 group-hover:border-neon transition-colors duration-500">
                  <img src={trainer.img} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={trainer.name} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform">
                     <h3 className="text-2xl font-display font-black italic uppercase italic leading-none">{trainer.name}</h3>
                     <p className="text-neon text-[10px] uppercase font-black tracking-widest mt-2">{trainer.Role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Women's Fitness Accent Section */}
      <section className="relative py-32 overflow-hidden z-10">
        <div className="absolute inset-0 bg-[#FF007F]/10 blur-3xl rounded-full mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
           <div className="order-2 lg:order-1">
             <div className="aspect-video rounded-3xl overflow-hidden border border-[#FF007F]/20 relative">
               <img 
                 src="https://images.unsplash.com/photo-1574680096145-d05b474e2158?auto=format&fit=crop&q=80&w=2070" 
                 alt="Women Fitness" 
                 className="w-full h-full object-cover filter brightness-75 grayscale opacity-80 mix-blend-luminosity"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center p-12">
                  <div className="max-w-xs space-y-4">
                     <p className="text-[#FF007F] font-black uppercase tracking-widest text-xs italic">Safety & Quality</p>
                     <h3 className="text-3xl font-display font-black italic uppercase text-white">Dedicated Women Sessions</h3>
                  </div>
               </div>
             </div>
           </div>
           
           <div className="order-1 lg:order-2 space-y-8">
             <div className="inline-block px-3 py-1 bg-[#FF007F] text-white text-[10px] font-black uppercase tracking-widest italic rounded">Safe & Secure</div>
             <h2 className="text-5xl md:text-7xl font-display font-black uppercase italic tracking-tighter">Empowering <span className="text-[#FF007F]">Women</span> Through Fitness.</h2>
             <p className="text-gray-400 text-lg font-light italic">
               We offer a dedicated environment for women with exclusive timings and specialized trainers. Focus on your goals in a space designed for your comfort and empowerment.
             </p>
             <div className="space-y-4">
                {[
                  "Exclusive Timings: 10 AM – 1 PM",
                  "Female Certified Trainers",
                  "Dedicated Zumba & Aerobics",
                  "Safe & Private Environment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FF007F]" />
                    <span className="text-sm uppercase tracking-wide font-bold">{item}</span>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="membership" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-5xl md:text-8xl font-display font-black uppercase italic tracking-tighter mb-4">Membership <span className="text-neon">tiers</span></h2>
             <p className="text-gray-500 uppercase tracking-[0.3em] text-xs font-bold italic">Invest in your transformation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Monthly", price: "2499", features: ["Full Equipment Access", "Locker Room", "General Training", "Timing: 5 AM - 10 PM"] },
              { name: "Quarterly", price: "6499", features: ["Basic Assessment", "General Training", "Locker Access", "Priority Service", "Timing: 5 AM - 10 PM"], popular: true },
              { name: "Yearly", price: "19999", features: ["12 Months Access", "Personal Coach Consult", "Premium Locker", "Discount on Supplements", "2 Guest Passes Month"] }
            ].map((plan, i) => (
              <div 
                key={i}
                className={`p-1 flex flex-col rounded-[2.5rem] relative ${plan.popular ? 'bg-gradient-to-b from-neon to-white/10' : 'bg-white/10'}`}
              >
                <div className="bg-black/40 backdrop-blur-2xl h-full rounded-[2.4rem] p-12 flex flex-col items-center text-center">
                  {plan.popular && <span className="absolute -top-4 bg-neon text-black px-6 py-1 rounded-full text-[10px] uppercase font-black tracking-widest italic">Most Popular</span>}
                  <h3 className="text-2xl font-display font-black italic uppercase mb-8 tracking-tighter">{plan.name}</h3>
                  <div className="flex items-baseline mb-8">
                    <span className="text-2xl font-black text-neon">₹</span>
                    <span className="text-7xl font-black italic">{plan.price}</span>
                  </div>
                  
                  <div className="w-full space-y-5 mb-12">
                    {plan.features.map((f, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-left">
                        <CheckCircle2 className="w-4 h-4 text-neon flex-shrink-0" />
                        <span className="text-[11px] uppercase tracking-wider text-gray-400 font-medium">{f}</span>
                      </div>
                    ))}
                  </div>
                  
                  <a 
                    href={`https://wa.me/${CONTACT_NUMBER.replace(/\D/g, '')}?text=Hi Ovi's Fitness Club, I want to join for the ${plan.name} plan.`}
                    className={`mt-auto w-full py-5 rounded-3xl font-black uppercase text-xs tracking-widest transition-all ${plan.popular ? 'bg-neon text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(204,255,0,0.4)]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                  >
                    Select Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation / Gallery */}
      <section id="transformation" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
           <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
              <div>
                <h2 className="text-5xl md:text-7xl font-display font-black uppercase italic tracking-tighter mb-4">Real <span className="text-neon">Work</span>.</h2>
                <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Results that speak for themselves</p>
              </div>
              <div className="flex gap-4">
                 <button className="bg-white/5 backdrop-blur-md px-6 py-4 rounded-full border border-white/10 hover:border-neon transition-colors italic text-sm text-gray-300 font-bold tracking-widest uppercase">View All Gallery</button>
              </div>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[300px]">
              {[
                { url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80", span: "md:col-span-2 md:row-span-2" },
                { url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80", span: "" },
                { url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80", span: "" },
                { url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80", span: "md:col-span-2" },
                { url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80", span: "" },
                { url: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80", span: "" }
              ].map((img, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={`${img.span} rounded-2xl overflow-hidden group relative border border-white/5`}
                >
                  <img 
                    src={img.url} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    alt="Gallery"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center italic">
                     <span className="text-neon font-black uppercase text-xl tracking-tighter">Legendary</span>
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-32 px-6 z-10">
        <div className="max-w-4xl mx-auto text-center bg-black/30 backdrop-blur-2xl border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl">
           <Star className="w-12 h-12 text-neon mx-auto mb-8" />
           <p className="text-3xl md:text-5xl font-display font-black italic tracking-tighter uppercase mb-12">
             "The best gym in Srinagar. Professional instructors, clean environment, and a motivating vibe that keeps me coming back every single day."
           </p>
           <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-neon bg-black">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div className="text-left">
                <p className="font-black italic uppercase text-neon tracking-tighter">Samiullah Wani</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Member since 2022</p>
              </div>
           </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 bg-black/20 backdrop-blur-3xl border border-white/5 p-8 md:p-16 rounded-[3rem]">
          <div className="space-y-12">
            <div>
              <h2 className="text-5xl md:text-7xl font-display font-black uppercase italic tracking-tighter mb-4">Get In <span className="text-neon">Touch</span>.</h2>
              <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Start your transformation journey</p>
            </div>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-neon border border-white/10">
                   <MapPin className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold uppercase tracking-tight text-lg mb-1">Our Location</h4>
                   <p className="text-gray-400 font-light italic">Food Circle Restaurant, 2nd Floor, Near Jamia Masjid Chowk, Nowgam, Srinagar, Kashmir</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-neon border border-white/10">
                   <Clock className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold uppercase tracking-tight text-lg mb-1">Club Hours</h4>
                   <p className="text-gray-400 font-light italic">General: 5 AM – 10 PM Daily</p>
                   <p className="text-[#FF007F] text-xs font-black uppercase tracking-widest mt-1">Female Sessions: 10 AM – 1 PM</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-neon border border-white/10">
                   <Phone className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold uppercase tracking-tight text-lg mb-1">Enquiries</h4>
                   <p className="text-gray-400 font-light italic">{CONTACT_NUMBER}</p>
                   <p className="text-neon text-xs font-black uppercase tracking-widest mt-1 italic">WhatsApp Available</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`} target="_blank" className="bg-white/5 p-5 rounded-2xl border border-white/10 hover:border-pink-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="bg-white/5 p-5 rounded-2xl border border-white/10 hover:border-neon transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden border border-white/10 relative h-[600px] shadow-2xl">
            {hasValidKey ? (
               <APIProvider apiKey={API_KEY}>
                  <Map
                    defaultCenter={LOCATION_COORD}
                    defaultZoom={15}
                    mapId={MAP_ID}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    gestureHandling="greedy"
                    disableDefaultUI
                    className="w-full h-full grayscale invert opacity-80"
                  >
                    <AdvancedMarker position={LOCATION_COORD}>
                       <Pin background="#ccff00" borderColor="#000" glyphColor="#000" scale={1.2} />
                    </AdvancedMarker>
                  </Map>
                  {/* Map Overlay Controls */}
                  <div className="absolute bottom-6 left-6 p-6 bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-xl max-w-sm hidden md:block">
                     <h4 className="font-display text-xl mb-3 text-neon italic uppercase tracking-tighter italic">Club Information</h4>
                     <div className="space-y-4 text-xs">
                       <div className="flex items-start gap-3">
                         <Clock className="w-4 h-4 mt-0.5 text-gray-500" />
                         <div>
                           <p className="text-gray-200 uppercase font-black tracking-widest italic">Open Daily</p>
                           <p className="text-gray-500">5:00 AM - 10:00 PM</p>
                         </div>
                       </div>
                       <div className="flex items-start gap-3">
                         <Phone className="w-4 h-4 mt-0.5 text-gray-500" />
                         <div>
                           <p className="text-gray-200 uppercase font-black tracking-widest italic">{CONTACT_NUMBER}</p>
                           <p className="text-gray-500">Call for free consultation</p>
                         </div>
                       </div>
                       <a 
                         href={MAP_URL}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="w-full py-3 bg-neon text-black font-black uppercase tracking-widest mt-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#d8ff00] transition-colors"
                       >
                          Get Directions <ExternalLink className="w-4 h-4" />
                       </a>
                     </div>
                  </div>
               </APIProvider>
            ) : (
               <div className="w-full h-full relative group">
                 <img 
                   src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=2070" 
                   className="w-full h-full object-cover grayscale opacity-30" 
                   alt="Map Placeholder"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/80 backdrop-blur-xl border border-white/10 p-12 rounded-[2.5rem] text-center max-w-sm">
                       <MapPin className="w-12 h-12 text-neon mx-auto mb-6" />
                       <h3 className="text-2xl font-display font-black italic uppercase tracking-tighter mb-4">Locate the Club</h3>
                       <p className="text-gray-500 text-sm font-light mb-8 italic">Find us at Jamia Masjid Chowk, Nowgam, Srinagar.</p>
                       <a 
                         href={MAP_URL} 
                         target="_blank" 
                         rel="noopener"
                         className="inline-flex items-center gap-3 bg-neon text-black px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 hover:shadow-[0_0_30px_rgba(204,255,0,0.3)] transition-all"
                       >
                         Open in Google Maps <ExternalLink className="w-4 h-4" />
                       </a>
                    </div>
                 </div>
               </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 px-6 relative z-10 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
           <div className="flex items-center gap-3 mb-8">
            <div className="bg-neon text-black p-2 rounded-sm font-black text-2xl italic leading-none">O</div>
            <span className="font-display font-black text-3xl tracking-tighter uppercase italic">Ovi's <span className="text-neon">Fitness</span> Club</span>
          </div>
          <p className="text-sm font-light italic text-gray-500 max-w-md mb-12">
            Your transformation starts the moment you decide to step in. The pride of Srinagar's fitness community since inception.
          </p>
          <div className="flex flex-wrap justify-center gap-10 text-[10px] uppercase font-black tracking-[0.3em] text-gray-600 mb-12">
             <a href="#about" className="hover:text-neon transition-colors">The Journey</a>
             <a href="#programs" className="hover:text-neon transition-colors">Our Plans</a>
             <a href="#trainers" className="hover:text-neon transition-colors">Instructors</a>
             <a href="#transformation" className="hover:text-neon transition-colors">Results</a>
          </div>
          <div className="w-full h-[1px] bg-white/5 mb-12"></div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-800">
             &copy; 2024 Ovi's Fitness Club. Designed for the Driven.
          </p>
        </div>
      </footer>
    </div>
  );
}
