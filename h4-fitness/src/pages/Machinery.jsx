import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FaDumbbell, FaFire, FaBolt, FaWeight, FaBicycle, FaChevronDown, FaChevronUp, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../components/Footer";

const machines = [
  {
    id: 9, name: "H4 Branded Dumbbells & Rack", brand: "H4 Fitness", category: "Free Weights", icon: <FaDumbbell />, img: "/machinery/medavakkam-dumbbells.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Custom H4 Fitness Studio branded rubber-coated dumbbells arranged on a heavy-duty multi-tier rack alongside the turf and cardio area.",
    specs: ["H4 Branded", "Multi-Tier Rack", "Rubber Coated", "Knurled Grip", "Turf Floor Access"],
    badge: "Free Weights", badgeColor: "#f97316", badgeBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: 10, name: "Functional & Cross-Training Rig", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-functional-rig.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Spacious functional training arena featuring a multi-station yellow and black rig, heavy punching bag, climbing rope, kettlebells, turf track, and rowing ergometer.",
    specs: ["Multi-Station Rig", "Punching Bag & Rope", "Turf Conditioning Track", "Kettlebells & Rower", "Mirror Wall"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 11, name: "45° Plate-Loaded Leg Press", brand: "Impulse", category: "Strength", icon: <FaWeight />, img: "/machinery/medavakkam-leg-press.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Heavy-duty 45-degree plate-loaded leg press with textured oversized footplate, dual weight storage horns, and smooth linear guide rails for lower-body strength training.",
    specs: ["45° Linear Track", "Plate-Loaded", "Anti-Slip Footplate", "Built-in Plate Storage", "Ergonomic Back Pad"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 12, name: "Afton Lifting Platform & Bumper Plates", brand: "Afton / Capital", category: "Free Weights", icon: <FaWeight />, img: "/machinery/medavakkam-deadlift-plates.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Dedicated Afton deadlift and Olympic lifting platform paired with color-coded Capital bumper plates on a vertical storage tree for compound barbell lifts.",
    specs: ["Shock-Absorbing Platform", "Color-Coded Bumper Plates", "Olympic Plate Tree", "Wood Center Deck", "Heavy-Duty Rubber"],
    badge: "Free Weights", badgeColor: "#f97316", badgeBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: 13, name: "Cardio Ellipticals & Spin Zone", brand: "Impulse / Commercial", category: "Cardio", icon: <FaBicycle />, img: "/machinery/medavakkam-cardio-zone.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Dedicated turf-lined cardio and conditioning zone equipped with commercial elliptical cross-trainers, spin bike, and Impulse upper-body press station.",
    specs: ["Commercial Ellipticals", "Spinning Bike", "Impulse Press Station", "Turf Cardio Lane", "Natural Daylight"],
    badge: "Cardio", badgeColor: "#0ea5e9", badgeBg: "rgba(14, 165, 233, 0.1)",
  },
  {
    id: 14, name: "Impulse Multi-Press & Lat Pulldown", brand: "Impulse", category: "Strength", icon: <FaDumbbell />, img: "/machinery/medavakkam-chest-press.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Impulse selectorized multi-press machine paired with a dual lat pulldown and seated row station, backed by full-wall bodybuilding murals.",
    specs: ["Selectorized Weight Stack", "Multi-Press Arms", "Lat Pulldown & Row", "Ergonomic Seat", "Commercial Grade"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 15, name: "Plate-Loaded T-Bar & Leg Stations", brand: "H4 Strength", category: "Strength", icon: <FaWeight />, img: "/machinery/medavakkam-plate-loaded.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Heavy-duty plate-loaded T-bar row and lower-body training stations with angled non-slip footplate and turf flooring.",
    specs: ["Plate-Loaded Resistance", "Angled Footplate", "Multi-Grip Handles", "Heavy Steel Frame", "Turf Zone"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 16, name: "Olympic Barbell & Strength Floor", brand: "H4 Fitness", category: "Free Weights", icon: <FaDumbbell />, img: "/machinery/medavakkam-barbell-rack.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Wall-mounted Olympic straight and EZ-curl barbell rack overlooking the main strength training floor with selectorized and plate-loaded machines.",
    specs: ["Olympic Straight Bars", "EZ-Curl Barbell", "Wall-Mounted Rack", "Knurled Steel Shafts", "Full Strength Floor"],
    badge: "Free Weights", badgeColor: "#f97316", badgeBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: 17, name: "Free Weight Benches & Preacher Curl", brand: "Impulse / H4", category: "Strength", icon: <FaDumbbell />, img: "/machinery/medavakkam-bench-press-zone.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Dedicated free-weight bench zone featuring flat, incline, and adjustable utility benches alongside a seated preacher curl station and power racks.",
    specs: ["Incline & Flat Benches", "Preacher Curl Station", "Multiple Angle Settings", "Anti-Slip Padding", "Power Rack Access"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 18, name: "Motorized & Curved Runner Treadmills", brand: "Commercial Cardio", category: "Cardio", icon: <FaBicycle />, img: "/machinery/medavakkam-treadmills.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Row of commercial motorized treadmills with digital consoles alongside a self-powered curved runner treadmill overlooking natural daylight windows.",
    specs: ["Motorized Treadmills", "Curved Sprint Runner", "LED Workout Consoles", "Turf Cardio Floor", "Natural Daylight"],
    badge: "Cardio", badgeColor: "#0ea5e9", badgeBg: "rgba(14, 165, 233, 0.1)",
  },
  {
    id: 19, name: "Capital Fitness Strength Row", brand: "Capital Fitness", category: "Strength", icon: <FaWeight />, img: "/machinery/medavakkam-capital-strength.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Full line of Capital Fitness plate-loaded and selectorized strength stations on turf flooring, featuring leg press, calf raise, and core/back trainers.",
    specs: ["Capital Fitness Line", "Plate-Loaded & Stack", "Turf Training Strip", "High-Traction Base", "Commercial Grade"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 20, name: "CrossFit & Group Conditioning Hall", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-crossfit-arena.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "High-ceiling functional fitness hall with full-length mirrors, rubber shock-absorbing floor, green sprint turf, climbing rope, and group training rigs.",
    specs: ["High-Ceiling Arena", "Full Mirror Wall", "Shock-Absorbing Floor", "Sprint Turf Lane", "Group Workout Ready"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 21, name: "Pegboard Rig, Rowing Erg & Heavy Bag", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-rig-rowing.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Dedicated functional rig setup equipped with wooden climbing pegboard, heavy boxing bag, climbing rope, rowing ergometer, and core stability gear.",
    specs: ["Climbing Pegboard", "Heavy Punching Bag", "Rowing Ergometer", "Climbing Rope", "BOSU & Bench"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 22, name: "Heavy H4 Dumbbells (2.5–45 kg)", brand: "H4 Fitness", category: "Free Weights", icon: <FaDumbbell />, img: "/machinery/medavakkam-heavy-dumbbells.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Full-spectrum H4 Fitness Studio branded rubber dumbbells ranging from 2.5 kg up to 45 kg on a three-tier heavy-duty steel rack.",
    specs: ["Range: 2.5–45 kg", "H4 Branded Endcaps", "Three-Tier Steel Rack", "Chrome Knurled Handles", "Anti-Slip Rubber"],
    badge: "Free Weights", badgeColor: "#f97316", badgeBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: 23, name: "Turf Track, AirBike & Kettlebell Zone", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-turf-conditioning.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Conditioning lane featuring an Assault AirBike, battle ropes, soft plyo boxes, medicine balls, and color-coded kettlebells alongside the rig.",
    specs: ["Assault AirBike", "Battle Ropes", "Soft Plyo Boxes", "Kettlebell Rack", "Medicine Balls"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 24, name: "Boxing Bag, Pegboard & Kettlebells", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-boxing-rig.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Heavy-duty USI boxing punching bag suspended on the rig alongside a wooden climbing pegboard, color-coded kettlebells, and plyometric jump boxes.",
    specs: ["USI Heavy Punching Bag", "Wooden Climbing Pegboard", "Color-Coded Kettlebells", "Plyo Jump Boxes", "Wall Ball Zone"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 25, name: "H4 Studio Reception & Nutrition Bar", brand: "H4 Fitness", category: "Studio", icon: <FaFire />, img: "/machinery/medavakkam-reception-studio.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Welcoming front reception counter at Medavakkam featuring QR check-in, member assistance desk, and curated pre-workout & protein supplements display.",
    specs: ["Member Check-In Desk", "Supplements Display", "Sanitized Front Area", "QR Payment Support", "Branded Studio Lobby"],
    badge: "Studio", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 26, name: "Battle Ropes & Dual AirBike Station", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-battle-ropes.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Dedicated HIIT conditioning strip featuring heavy battle ropes anchored to the rig, Assault AirBike, step risers, and slam balls on green turf.",
    specs: ["Heavy Battle Ropes", "Assault AirBike", "Aerobic Step Risers", "Medicine & Slam Balls", "Turf HIIT Strip"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 27, name: "Functional Training & Rope Climb Rig", brand: "H4 Functional", category: "Functional", icon: <FaBolt />, img: "/machinery/medavakkam-functional-hall.jpg",
    branch: "medavakkam", branchLabel: "Medavakkam Branch",
    desc: "Full-span functional training rig equipped with vertical climbing rope, pull-up bars, heavy bag, rowing machine, and kettlebell storage.",
    specs: ["Vertical Climbing Rope", "Multi-Grip Pull-Up Rig", "Rowing Ergometer", "Heavy Boxing Bag", "Full Turf Runway"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 1, name: "Multi-Station Gym Machines", brand: "Impulse", category: "Strength", icon: <FaDumbbell />, img: "/gym/gym1.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Premium multi-station gym machines featuring shoulder press, lat pulldown, chest fly and more — all in a sleek, space-optimized layout with mirror panels.",
    specs: ["Multiple Stations", "Adjustable Weights", "Mirror Panels", "Anti-slip Flooring", "Commercial Grade"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 2, name: "Functional Trainer Station", brand: "Impulse", category: "Functional", icon: <FaBolt />, img: "/gym/gym2.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Heavy-duty dual cable functional trainer with full adjustable pulley system. Ideal for crossovers, rows, and 360° functional fitness training.",
    specs: ["Dual Cable Stacks", "360° Adjustable", "Multiple Grips", "Steel Frame", "Anti-slip Base"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 3, name: "H4 Branded Dumbbells Set", brand: "H4 Fitness", category: "Free Weights", icon: <FaDumbbell />, img: "/gym/gym3.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Exclusive H4 Fitness Studio branded dumbbells from 2.5 kg to 50 kg. Custom-designed with the H4 logo in yellow — built for durability and comfort.",
    specs: ["Range: 2.5–50 kg", "H4 Branded", "Anti-Roll Shape", "Knurled Handle", "Multi-tier Rack"],
    badge: "Free Weights", badgeColor: "#f97316", badgeBg: "rgba(249, 115, 22, 0.1)",
  },
  {
    id: 4, name: "Smith Machine / Squat Rack", brand: "Impulse", category: "Strength", icon: <FaWeight />, img: "/gym/gym4.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Professional Smith machine with integrated squat rack, motivational wall mural backdrop. Perfect for squats, bench press and shoulder press with safety features.",
    specs: ["Guided Bar Path", "Safety Catchers", "Weight Pegs", "Adjustable Bench", "Olympic Bar Included"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 5, name: "Cable Crossover Machine", brand: "Impulse", category: "Functional", icon: <FaBolt />, img: "/gym/gym5.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Premium cable crossover with dual adjustable pulleys across full height range. Target chest, shoulders, arms, and back with unmatched range of motion.",
    specs: ["Full-Height Adjust", "Dual Pulleys", "Heavy Weight Stack", "Multiple Attachments", "Steel Construction"],
    badge: "Functional", badgeColor: "#10b981", badgeBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: 6, name: "Professional Treadmill", brand: "Life Fitness", category: "Cardio", icon: <FaBicycle />, img: "/gym/gym6.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Commercial-grade treadmill with speed up to 20 km/h, incline to 15%, built-in heart rate monitor, and 15+ workout programs. Perfect for warm-up, fat burn, and interval training.",
    specs: ["Speed: 0.5–20 km/h", "Incline: 0–15%", "Programs: 15+", "Heart Rate Monitor", "LCD Display"],
    badge: "Cardio", badgeColor: "#0ea5e9", badgeBg: "rgba(14, 165, 233, 0.1)",
  },
  {
    id: 7, name: "Olympic Bench Press", brand: "Technogym", category: "Strength", icon: <FaDumbbell />, img: "/gym/gym9.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Heavy-duty Olympic bench press with safety catchers, adjustable height, and 200kg capacity. Ideal for chest development, tricep press, and upper body training.",
    specs: ["Max Load: 200 kg", "Adjustable Height", "Safety Catchers", "Olympic Bar: 20 kg", "Anti-slip Pad"],
    badge: "Strength", badgeColor: "#f5c518", badgeBg: "rgba(245, 197, 24, 0.1)",
  },
  {
    id: 8, name: "InBody 270 Body Analyzer", brand: "InBody", category: "Technology", icon: <FaFire />, img: "/gym/gym7.jpg",
    branch: "semmancheri", branchLabel: "Semmancheri Branch",
    desc: "Medical-grade body composition analyzer providing detailed muscle mass, body fat %, visceral fat, and body water insights. Used by professionals worldwide.",
    specs: ["Medical Accuracy", "Muscle Mass Data", "Body Fat %", "Visceral Fat Level", "Water Analysis"],
    badge: "Technology", badgeColor: "#ec4899", badgeBg: "rgba(236, 72, 153, 0.1)",
  },
];

const categories = ["All", "Cardio", "Strength", "Functional", "Free Weights", "Technology", "Studio"];

function MachineCard({ machine, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -50 }}
      transition={{ duration: 0.5, delay: index * 0.05, type: "spring", bounce: 0.4 }}
      whileHover={{ 
        y: -10, 
        scale: 1.02, 
        borderColor: "rgba(245,197,24,0.4)",
        boxShadow: "0 20px 40px rgba(245,197,24,0.15)"
      }}
      className="group"
      style={{
        display: "flex", flexDirection: "column",
        background: "#111", border: "1px solid #222",
        borderRadius: 16, overflow: "hidden",
        transition: "border-color 0.3s"
      }}
    >
      {/* Image fixed height */}
      <div style={{ position: "relative", height: 200, overflow: "hidden", flexShrink: 0 }}>
        <motion.img
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ duration: 0.6 }}
          src={machine.img} alt={machine.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(17,17,17,1), transparent 70%)" }} />

        {/* Category badge */}
        <motion.div 
          whileHover={{ scale: 1.1 }}
          style={{
            position: "absolute", top: 12, left: 12,
            fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: "999px",
            textTransform: "uppercase", letterSpacing: "1px",
            color: machine.badgeColor, background: machine.badgeBg, border: `1px solid ${machine.badgeColor}40`
          }}
        >
          {machine.badge}
        </motion.div>

        {/* Icon */}
        <motion.div 
          animate={{ rotate: [0, -15, 15, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", top: 12, right: 12,
            width: 32, height: 32, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            color: "#f5c518", fontSize: 14
          }}
        >
          {machine.icon}
        </motion.div>
      </div>

      {/* Content wrapper */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
          <p style={{ color: "#f5c518", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: 0 }}>
            {machine.brand}
          </p>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(255,255,255,0.06)",
            color: "#aaa",
            fontSize: 9.5,
            fontWeight: 700,
            padding: "3px 8px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.1)",
            flexShrink: 0,
          }}>
            <FaMapMarkerAlt style={{ fontSize: 9, color: "#f5c518" }} />
            {machine.branchLabel}
          </span>
        </div>
        <h3 style={{ color: "#fff", fontWeight: 900, fontSize: 16, lineHeight: 1.2, margin: "0 0 8px" }}>
          {machine.name}
        </h3>
        
        <AnimatePresence mode="wait">
          <motion.p 
            key={expanded ? "full" : "short"}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ color: "#999", fontSize: 12, lineHeight: 1.6, margin: 0, overflow: "hidden" }}
          >
            {expanded ? machine.desc : machine.desc.slice(0, 90) + "…"}
          </motion.p>
        </AnimatePresence>

        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
          <AnimatePresence>
            {(expanded ? machine.specs : machine.specs.slice(0, 3)).map((spec, i) => (
              <motion.div 
                key={spec}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: i * 0.05 }}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <div style={{ width: 4, height: 4, background: "#f5c518", borderRadius: "50%", flexShrink: 0 }} />
                <span style={{ color: "#777", fontSize: 11 }}>{spec}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ backgroundColor: "#f5c518", color: "#000", scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setExpanded(!expanded)}
          style={{
            marginTop: 16, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            border: "1px solid rgba(245,197,24,0.25)", background: "transparent", color: "#f5c518",
            fontWeight: 700, padding: "10px", borderRadius: 12, cursor: "pointer",
            fontSize: 11, textTransform: "uppercase", letterSpacing: "1px",
            transition: "background 0.3s, color 0.3s"
          }}
        >
          {expanded ? (
            <><FaChevronUp style={{ fontSize: 10 }} /> Show Less</>
          ) : (
            <><FaChevronDown style={{ fontSize: 10 }} /> View Details</>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Machinery() {
  useEffect(() => { document.title = "Machinery – H4 Fitness Studio | Medavakkam & Semmancheri"; }, []);

  const [selectedBranch, setSelectedBranch] = useState("all");
  const [activeCategory, setActiveCategory] = useState("All");
  const headRef = useRef(null);
  const inView  = useInView(headRef, { once: true });

  const [titleText, setTitleText] = useState("");
  const fullTitle = "PREMIUM MACHINES";
  useEffect(() => {
    if (inView && titleText.length < fullTitle.length) {
      const timeout = setTimeout(() => {
        setTitleText(fullTitle.substring(0, titleText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [titleText, inView]);

  const medavakkamCount = machines.filter((m) => m.branch === "medavakkam").length;
  const semmancheriCount = machines.filter((m) => m.branch === "semmancheri").length;

  const filtered = machines.filter((m) => {
    const matchesBranch = selectedBranch === "all" || m.branch === selectedBranch;
    const matchesCategory = activeCategory === "All" || m.category === activeCategory;
    return matchesBranch && matchesCategory;
  });

  return (
    <main className="page-wrapper">
      {/* ── Page Hero ── */}
      <section style={{ position: "relative", padding: "80px 0", background: "#000", overflow: "hidden" }}>
        <div 
          style={{ 
            position: "absolute", inset: 0, 
            backgroundImage: "url('/gym/gym6.jpg')", 
            backgroundSize: "cover", backgroundPosition: "center", opacity: 0.3 
          }} 
        />
        <motion.div 
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 grid-bg" style={{ opacity: 0.15 }} 
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(245,197,24,0.04), transparent)" }} />

        <div className="container" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }} ref={headRef}>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            style={{ color: "#f5c518", textTransform: "uppercase", letterSpacing: "3px", fontSize: 12, fontWeight: 600, marginBottom: 12 }}
          >
            Equipment & Machinery
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12 }}
            className="display-font"
            style={{ color: "#fff", fontSize: "clamp(42px, 6vw, 80px)", margin: 0, lineHeight: 1.1 }}
          >
            <span className="inline-flex items-center" style={{ minHeight: "1.1em" }}>
              {titleText.substring(0, 8)}
              <span className="gradient-text">{titleText.substring(8)}</span>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                style={{ display: "inline-block", width: "6px", height: "0.9em", backgroundColor: "#f5c518", marginLeft: "4px" }}
              />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
            style={{ color: "#999", marginTop: 12, fontSize: 16, maxWidth: 540, lineHeight: 1.7 }}
          >
            50+ state-of-the-art machines across both Medavakkam & Semmancheri branches, maintained
            to the highest standards.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.35, type: "spring" }}
            style={{ width: 64, height: 2, background: "#f5c518", marginTop: 20 }}
          />
        </div>
      </section>

      {/* ── Filter + Grid ── */}
      <section style={{ padding: "64px 0", background: "#0a0a0a" }}>
        <div className="container">

          {/* Branch Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 28
            }}
          >
            {[
              { id: "all", label: "All Machinery", count: machines.length },
              { id: "medavakkam", label: "Medavakkam Branch", count: medavakkamCount },
              { id: "semmancheri", label: "Semmancheri Branch", count: semmancheriCount },
            ].map((tab) => {
              const isActive = selectedBranch === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedBranch(tab.id)}
                  style={{
                    background: isActive ? "#f5c518" : "#141414",
                    color: isActive ? "#000" : "#bbb",
                    border: isActive ? "1px solid #f5c518" : "1px solid #282828",
                    borderRadius: 999,
                    padding: "10px 22px",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.25s",
                    boxShadow: isActive ? "0 4px 20px rgba(245,197,24,0.3)" : "none"
                  }}
                >
                  {tab.id !== "all" && <FaMapMarkerAlt style={{ fontSize: 11 }} />}
                  <span>{tab.label}</span>
                  <span style={{
                    background: isActive ? "#000" : "#242424",
                    color: isActive ? "#f5c518" : "#888",
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: "2px 8px",
                    borderRadius: 999
                  }}>
                    {tab.count}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, marginBottom: 40 }}
          >
            {categories.map((cat) => (
              <div key={cat} style={{ position: "relative" }}>
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    style={{ position: "absolute", inset: 0, background: "#f5c518", borderRadius: "999px" }}
                  />
                )}
                <motion.button
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    position: "relative",
                    padding: "8px 16px", borderRadius: "999px",
                    fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px",
                    border: activeCategory === cat ? "1px solid transparent" : "1px solid #333",
                    background: "transparent",
                    color: activeCategory === cat ? "#000" : "#999",
                    cursor: "pointer", transition: "color 0.25s",
                    zIndex: 1
                  }}
                >
                  {cat}
                </motion.button>
              </div>
            ))}
          </motion.div>

          {/* Machine grid */}
          {filtered.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-start"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((machine, i) => (
                  <MachineCard key={machine.id} machine={machine} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div style={{ textAlign: "center", padding: "48px 16px", color: "#888" }}>
              <p style={{ fontSize: 15, marginBottom: 16 }}>
                No machines listed under <strong style={{ color: "#fff" }}>{activeCategory}</strong> for this branch.
              </p>
              <button
                onClick={() => setActiveCategory("All")}
                style={{
                  background: "#f5c518",
                  color: "#000",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "pointer"
                }}
              >
                Show All Categories
              </button>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Machinery;