"use client";

import { useState, useMemo } from "react";
import {
  MapPin, Search, ShieldCheck, IndianRupee, Clock, Users, Briefcase,
  CheckCircle2, Star, Bookmark, BookmarkCheck, Plus, SlidersHorizontal,
  User, Phone, Mail, Award, Wallet, Bell, LogOut, LayoutGrid, Map as MapIcon,
  X, ChevronRight, AlertCircle, Check, Building2, Sparkles, Filter
} from "lucide-react";

type Role = "home" | "worker" | "organizer" | "profile" | "admin";

interface Shift {
  id: number;
  title: string;
  org: string;
  zone: string;
  venue: string;
  lat: number;
  lng: number;
  date: string;
  time: string;
  hours: number;
  pay: number;
  workersNeeded: number;
  workersFilled: number;
  category: string;
  dressCode: string;
  perks: string[];
  pin: string;
  kycVerified: boolean;
  urgency: "High" | "Normal";
  description: string;
  requirements: string[];
}

const INITIAL_SHIFTS: Shift[] = [
  {
    id: 1, title: "Tech Summit Registration & Badge Desk", org: "Apex Events BLR", zone: "Hebbal",
    venue: "Manyata Tech Park, Block D2", lat: 13.0458, lng: 77.6203, date: "Sat, 28 Dec",
    time: "9:00 AM – 5:00 PM", hours: 8, pay: 1000, workersNeeded: 10, workersFilled: 6,
    category: "Corporate", dressCode: "Black Polo & Dark Jeans", perks: ["Lunch Included", "Certificate"],
    pin: "4821", kycVerified: true, urgency: "High",
    description: "Welcome attendees, scan QR passes, hand out event badges, and assist VIP speakers at the main reception.",
    requirements: ["18+ Age Verified", "Good English Communication", "Smartphone for QR Scan"]
  },
  {
    id: 2, title: "Product Launch Hospitality Crew", org: "Nova Brand Studio", zone: "Indiranagar",
    venue: "100 Feet Road, Indiranagar Club", lat: 12.9719, lng: 77.6412, date: "Sun, 29 Dec",
    time: "4:00 PM – 10:00 PM", hours: 6, pay: 1200, workersNeeded: 6, workersFilled: 4,
    category: "Launch", dressCode: "Formal Black Attire", perks: ["Dinner Included", "Same-Day UPI"],
    pin: "7390", kycVerified: true, urgency: "High",
    description: "Greet guests, manage entry list, escort media representatives, and coordinate backstage timing.",
    requirements: ["18+ Age Verified", "Groomed Presentation", "Punctual Arrival (3:30 PM)"]
  },
  {
    id: 3, title: "Concert Gate & Crowd Management", org: "PulseLive Bengaluru", zone: "Whitefield",
    venue: "Phoenix Marketcity Arena", lat: 12.9965, lng: 77.6961, date: "Fri, 03 Jan",
    time: "2:00 PM – 10:00 PM", hours: 8, pay: 1100, workersNeeded: 15, workersFilled: 9,
    category: "Concert", dressCode: "Provided Event T-Shirt", perks: ["Snacks + Dinner", "Travel Allowance"],
    pin: "2154", kycVerified: true, urgency: "Normal",
    description: "Ticket wristbanding, VIP lane queuing, stage perimeter support, and emergency exit guidance.",
    requirements: ["18+ Age Verified", "Comfortable Standing 8 hrs", "Team Player"]
  },
  {
    id: 4, title: "Startup Expo Booth Promoter", org: "VentureGrid India", zone: "Koramangala",
    venue: "4th Block, Koramangala Convention", lat: 12.9352, lng: 77.6245, date: "Sat, 04 Jan",
    time: "10:00 AM – 6:00 PM", hours: 8, pay: 950, workersNeeded: 8, workersFilled: 3,
    category: "Exhibition", dressCode: "Smart Casuals", perks: ["Lunch Included", "Referral Bonus"],
    pin: "6632", kycVerified: true, urgency: "Normal",
    description: "Engage expo visitors, explain product flyers, collect lead scans, and assist booth founders.",
    requirements: ["18+ Age Verified", "Confident Speaker", "Sales-Friendly Attitude"]
  },
  {
    id: 5, title: "Luxury Wedding Guest Escort", org: "RoyalKnot Planners", zone: "MG Road",
    venue: "The Taj West End Lawn", lat: 12.9847, lng: 77.5844, date: "Sun, 05 Jan",
    time: "5:00 PM – 11:00 PM", hours: 6, pay: 1400, workersNeeded: 12, workersFilled: 7,
    category: "Hospitality", dressCode: "Ethnic / Black Suit", perks: ["Buffet Dinner", "Same-Day UPI"],
    pin: "9045", kycVerified: true, urgency: "High",
    description: "Coordinate guest seating, hamper distribution, valet coordination, and VIP family hospitality.",
    requirements: ["18+ Age Verified", "Polite Hospitality Tone", "English/Kannada Preferred"]
  },
  {
    id: 6, title: "Retail Pop-Up Weekend Associate", org: "ThreadCraft Apparel", zone: "HSR Layout",
    venue: "27th Main Road, Sector 1", lat: 12.9121, lng: 77.6446, date: "Sat, 11 Jan",
    time: "11:00 AM – 7:00 PM", hours: 8, pay: 900, workersNeeded: 5, workersFilled: 2,
    category: "Retail", dressCode: "Clean Casuals", perks: ["Store Discount", "Lunch"],
    pin: "3188", kycVerified: true, urgency: "Normal",
    description: "Assist shoppers with sizes, keep racks tidy, manage UPI checkout counter, and track inventory.",
    requirements: ["18+ Age Verified", "Basic Math & UPI Familiarity"]
  }
];

const ZONES = ["All Zones", "Hebbal", "Indiranagar", "Whitefield", "Koramangala", "MG Road", "HSR Layout"];
const CATEGORIES = ["All", "Corporate", "Launch", "Concert", "Exhibition", "Hospitality", "Retail"];

export default function ShiftBridgeApp() {
  const [role, setRole] = useState<Role>("worker");
  const [shifts, setShifts] = useState<Shift[]>(INITIAL_SHIFTS);
  const [search, setSearch] = useState("");
  const [selectedZone, setSelectedZone] = useState("All Zones");
  const [selectedCat, setSelectedCat] = useState("All");
  const [minPay, setMinPay] = useState(0);
  const [viewMode, setViewMode] = useState<"split" | "list">("split");
  const [activeShift, setActiveShift] = useState<Shift>(INITIAL_SHIFTS[0]);
  const [savedIds, setSavedIds] = useState<number[]>([2]);
  const [appliedIds, setAppliedIds] = useState<number[]>([1]);
  const [checkedInIds, setCheckedInIds] = useState<number[]>([]);
  const [pinInput, setPinInput] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Worker Profile State
  const [profile, setProfile] = useState({
    name: "Arjun Sharma",
    college: "Atria Institute of Technology",
    zone: "Hebbal, Bengaluru",
    phone: "+91 98765 43210",
    email: "arjun.blr@example.com",
    upi: "arjun@okaxis",
    ageVerified: true,
    reliability: 4.8,
    completedShifts: 14,
    totalEarned: 15400,
    skills: ["Hospitality", "QR Check-in", "Crowd Control", "English / Kannada"]
  });

  // Organizer Form State
  const [newShift, setNewShift] = useState({
    title: "", org: "Your Event Company", zone: "Hebbal", venue: "",
    date: "Sat, 18 Jan", time: "10:00 AM – 6:00 PM", pay: 1000, workers: 5, category: "Corporate"
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filteredShifts = useMemo(() => {
    return shifts.filter((s) => {
      const matchSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.org.toLowerCase().includes(search.toLowerCase()) ||
        s.zone.toLowerCase().includes(search.toLowerCase());
      const matchZone = selectedZone === "All Zones" || s.zone === selectedZone;
      const matchCat = selectedCat === "All" || s.category === selectedCat;
      const matchPay = s.pay >= minPay;
      return matchSearch && matchZone && matchCat && matchPay;
    });
  }, [shifts, search, selectedZone, selectedCat, minPay]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    notify(savedIds.includes(id) ? "Removed from saved shifts" : "Saved to your list");
  };

  const handleApply = (shift: Shift) => {
    if (!appliedIds.includes(shift.id)) {
      setAppliedIds([...appliedIds, shift.id]);
      notify(`Applied for ${shift.title}! Check-in PIN unlocked.`);
    }
  };

  const handlePinCheckIn = (shift: Shift) => {
    if (pinInput.trim() === shift.pin) {
      setCheckedInIds([...checkedInIds, shift.id]);
      setPinInput("");
      notify("Attendance verified via 4-digit venue PIN!");
    } else {
      notify(`Wrong PIN. Demo PIN for this shift is ${shift.pin}`);
    }
  };

  const handlePostShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShift.title || !newShift.venue) return notify("Please enter title and venue.");
    const coords: Record<string, [number, number]> = {
      Hebbal: [13.0458, 77.6203], Indiranagar: [12.9719, 77.6412], Whitefield: [12.9965, 77.6961],
      Koramangala: [12.9352, 77.6245], "MG Road": [12.9847, 77.5844], "HSR Layout": [12.9121, 77.6446]
    };
    const [lat, lng] = coords[newShift.zone] || [12.9716, 77.5946];
    const created: Shift = {
      id: Date.now(), title: newShift.title, org: newShift.org, zone: newShift.zone,
      venue: newShift.venue, lat, lng, date: newShift.date, time: newShift.time, hours: 8,
      pay: Number(newShift.pay), workersNeeded: Number(newShift.workers), workersFilled: 0,
      category: newShift.category, dressCode: "Smart Casuals", perks: ["Verified Listing", "Direct UPI"],
      pin: String(Math.floor(1000 + Math.random() * 9000)), kycVerified: true, urgency: "High",
      description: "Live shift posted via ShiftBridge Organizer Portal.", requirements: ["18+ Age Verified"]
    };
    setShifts([created, ...shifts]);
    setActiveShift(created);
    setRole("worker");
    setNewShift({ ...newShift, title: "", venue: "" });
    notify("Shift published live on Bengaluru Map!");
  };

  // Convert Bengaluru lat/lng to visual % inside our interactive map box
  const mapBounds = { minLat: 12.88, maxLat: 13.08, minLng: 77.54, maxLng: 77.73 };
  const toXY = (lat: number, lng: number) => ({
    left: `${Math.min(92, Math.max(8, ((lng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * 100))}%`,
    top: `${Math.min(88, Math.max(12, (1 - (lat - mapBounds.minLat) / (mapBounds.maxLat - mapBounds.minLat)) * 100))}%`
  });

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col">
      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-zinc-950 px-4 py-3 text-sm font-medium text-emerald-400 shadow-2xl">
          <CheckCircle2 className="h-4 w-4" /> {toast}
        </div>
      )}

      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setRole("worker")} className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
              SHIFTBRIDGE <span className="hidden text-xs font-semibold text-zinc-500 sm:inline">BENGALURU</span>
            </button>
            <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 md:inline">
              LIVE DEMO • V1
            </span>
          </div>

          <nav className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 p-1">
            {[
              { id: "worker", label: "Explore Map", icon: MapIcon },
              { id: "organizer", label: "Post Shift", icon: Plus },
              { id: "profile", label: "Profile & Wallet", icon: User },
              { id: "admin", label: "Admin", icon: ShieldCheck },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setRole(item.id as Role)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  role === item.id ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ==================== WORKER EXPLORE + NOBROKER-STYLE MAP ==================== */}
      {role === "worker" && (
        <div className="flex flex-1 flex-col">
          {/* FILTER BAR */}
          <div className="border-b border-zinc-800 bg-zinc-950/90 px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search shifts, venues, or organizers..."
                  className="w-full rounded-xl border border-zinc-800 bg-black py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}
                className="rounded-xl border border-zinc-800 bg-black px-3 py-2 text-sm text-zinc-200 outline-none focus:border-emerald-500">
                {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
              </select>

              <select value={selectedCat} onChange={(e) => setSelectedCat(e.target.value)}
                className="rounded-xl border border-zinc-800 bg-black px-3 py-2 text-sm text-zinc-200 outline-none focus:border-emerald-500">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
              </select>

              <select value={minPay} onChange={(e) => setMinPay(Number(e.target.value))}
                className="rounded-xl border border-zinc-800 bg-black px-3 py-2 text-sm text-zinc-200 outline-none focus:border-emerald-500">
                <option value={0}>Any Pay</option>
                <option value={900}>₹900+ / shift</option>
                <option value={1000}>₹1,000+ / shift</option>
                <option value={1200}>₹1,200+ / shift</option>
              </select>

              <div className="flex rounded-xl border border-zinc-800 bg-black p-0.5">
                <button onClick={() => setViewMode("split")} className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${viewMode === "split" ? "bg-zinc-800 text-white" : "text-zinc-500"}`}>
                  Map + List
                </button>
                <button onClick={() => setViewMode("list")} className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${viewMode === "list" ? "bg-zinc-800 text-white" : "text-zinc-500"}`}>
                  Grid
                </button>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT: SPLIT MAP (LIKE NOBROKER) */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:flex-row">
            {/* LEFT: SHIFT LIST */}
            <div className={`${viewMode === "split" ? "lg:w-[44%]" : "w-full"} border-r border-zinc-800 p-4 space-y-3 overflow-y-auto lg:max-h-[calc(100vh-130px)]`}>
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-medium text-zinc-400">
                  Showing <strong className="text-white">{filteredShifts.length}</strong> verified shifts in Bengaluru
                </p>
                <span className="text-[11px] text-emerald-400">Click any pin or card</span>
              </div>

              <div className={viewMode === "list" ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
                {filteredShifts.map((s) => {
                  const isActive = activeShift?.id === s.id;
                  const isApplied = appliedIds.includes(s.id);
                  const isChecked = checkedInIds.includes(s.id);
                  const isSaved = savedIds.includes(s.id);
                  return (
                    <div
                      key={s.id}
                      onClick={() => setActiveShift(s)}
                      className={`cursor-pointer rounded-2xl border p-4 transition ${
                        isActive ? "border-emerald-500 bg-emerald-500/[0.06]" : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">{s.zone}</span>
                            <span className="rounded bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400">{s.category}</span>
                            {s.urgency === "High" && <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400">Urgent</span>}
                          </div>
                          <h3 className="mt-2 font-bold text-white">{s.title}</h3>
                          <p className="text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> {s.org}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-extrabold text-emerald-400">₹{s.pay}</div>
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleSave(s.id); }}
                            className="mt-1 text-zinc-500 hover:text-emerald-400"
                          >
                            {isSaved ? <BookmarkCheck className="h-4 w-4 text-emerald-400" /> : <Bookmark className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {s.date}, {s.time}</span>
                        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {s.workersFilled}/{s.workersNeeded} filled</span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-zinc-800/80 pt-3">
                        <div className="flex gap-1.5">
                          {s.perks.slice(0, 2).map((p) => (
                            <span key={p} className="rounded-md bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-300">{p}</span>
                          ))}
                        </div>
                        {isChecked ? (
                          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Checked In</span>
                        ) : isApplied ? (
                          <span className="text-xs font-semibold text-sky-400">Applied ✓</span>
                        ) : (
                          <span className="text-xs font-semibold text-zinc-400 flex items-center">Details <ChevronRight className="h-3.5 w-3.5" /></span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: INTERACTIVE BENGALURU MAP + SELECTED SHIFT DRAWER */}
            {viewMode === "split" && (
              <div className="flex-1 flex flex-col lg:max-h-[calc(100vh-130px)]">
                {/* INTERACTIVE MAP CANVAS */}
                <div className="relative h-[360px] lg:h-[58%] w-full overflow-hidden border-b border-zinc-800 bg-[#070a09]">
                  {/* Map Grid & Bengaluru Zone Overlay */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: "linear-gradient(#27272a 1px, transparent 1px), linear-gradient(90deg, #27272a 1px, transparent 1px)",
                    backgroundSize: "48px 48px"
                  }} />
                  {/* Simulated Outer Ring Road / Arterials */}
                  <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M 10 20 Q 50 10 85 35 T 70 85 Q 35 90 15 60 Z" fill="none" stroke="#10b981" strokeWidth="0.6" strokeDasharray="2 2" />
                    <path d="M 20 80 L 80 20" stroke="#52525b" strokeWidth="0.4" />
                    <path d="M 15 45 L 88 55" stroke="#52525b" strokeWidth="0.4" />
                  </svg>

                  {/* Map Header Badge */}
                  <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-xl border border-zinc-800 bg-black/90 px-3 py-1.5 text-xs backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="font-semibold">Bengaluru Live Shift Map</span>
                    <span className="text-zinc-500">• {filteredShifts.length} pins</span>
                  </div>

                  {/* Floating Price Pins (NoBroker Style) */}
                  {filteredShifts.map((s) => {
                    const pos = toXY(s.lat, s.lng);
                    const isActive = activeShift?.id === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => setActiveShift(s)}
                        style={{ left: pos.left, top: pos.top }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-extrabold shadow-xl transition-all ${
                          isActive
                            ? "z-20 scale-115 bg-emerald-500 text-black ring-4 ring-emerald-500/30"
                            : "z-10 bg-zinc-900 text-white border border-zinc-700 hover:bg-emerald-500 hover:text-black"
                        }`}
                      >
                        ₹{s.pay}
                        <span className="ml-1 hidden text-[10px] font-medium opacity-80 sm:inline">• {s.zone}</span>
                      </button>
                    );
                  })}

                  <div className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-2.5 py-1 text-[10px] text-zinc-500 border border-zinc-800">
                    OpenStreetMap Link Ready • Demo Coordinates
                  </div>
                </div>

                {/* SELECTED SHIFT FULL DETAILS PANEL */}
                {activeShift && (
                  <div className="flex-1 overflow-y-auto bg-zinc-950 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                          <ShieldCheck className="h-4 w-4" /> KYC Verified Organizer • {activeShift.org}
                        </div>
                        <h2 className="mt-1 text-xl font-extrabold text-white">{activeShift.title}</h2>
                        <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> {activeShift.venue}, {activeShift.zone} • {activeShift.date} ({activeShift.time})
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-emerald-400">₹{activeShift.pay}</div>
                        <div className="text-[11px] text-zinc-400">Direct UPI • ₹{Math.round(activeShift.pay / activeShift.hours)}/hr</div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{activeShift.description}</p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-zinc-800 bg-black p-3">
                        <div className="text-[11px] font-semibold uppercase text-zinc-500">Dress Code</div>
                        <div className="mt-0.5 text-sm font-medium">{activeShift.dressCode}</div>
                      </div>
                      <div className="rounded-xl border border-zinc-800 bg-black p-3">
                        <div className="text-[11px] font-semibold uppercase text-zinc-500">Requirements</div>
                        <div className="mt-0.5 text-xs text-zinc-300">{activeShift.requirements.join(" • ")}</div>
                      </div>
                    </div>

                    {/* ACTION / PIN CHECK-IN */}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {!appliedIds.includes(activeShift.id) ? (
                        <button
                          onClick={() => handleApply(activeShift)}
                          className="rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-bold text-black hover:bg-emerald-400"
                        >
                          Apply in 1 Click (Free)
                        </button>
                      ) : checkedInIds.includes(activeShift.id) ? (
                        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" /> Venue Attendance Verified!
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            value={pinInput}
                            onChange={(e) => setPinInput(e.target.value)}
                            placeholder={`PIN (Demo: ${activeShift.pin})`}
                            className="rounded-xl border border-zinc-700 bg-black px-3 py-2 text-sm outline-none focus:border-emerald-500"
                          />
                          <button
                            onClick={() => handlePinCheckIn(activeShift)}
                            className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-zinc-200"
                          >
                            Verify PIN Check-In
                          </button>
                        </div>
                      )}
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${activeShift.lat},${activeShift.lng}`}
                        target="_blank" rel="noreferrer"
                        className="rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-emerald-500"
                      >
                        Open in Google Maps ↗
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== ORGANIZER POST SHIFT ==================== */}
      {role === "organizer" && (
        <div className="mx-auto w-full max-w-3xl px-6 py-10">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
            <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              Organizer Portal • KYC Verified
            </span>
            <h1 className="mt-3 text-3xl font-extrabold">Publish a Live Event Shift</h1>
            <p className="mt-1 text-sm text-zinc-400">Your shift immediately appears as a clickable pin on the Bengaluru Explore Map.</p>

            <form onSubmit={handlePostShift} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-zinc-400">Shift Title</label>
                  <input required value={newShift.title} onChange={(e) => setNewShift({ ...newShift, title: e.target.value })}
                    placeholder="e.g. Marathon Water Station Crew"
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Organization Name</label>
                  <input required value={newShift.org} onChange={(e) => setNewShift({ ...newShift, org: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-zinc-400">Bengaluru Zone</label>
                  <select value={newShift.zone} onChange={(e) => setNewShift({ ...newShift, zone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500">
                    {ZONES.filter((z) => z !== "All Zones").map((z) => <option key={z} value={z}>{z}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Venue Address</label>
                  <input required value={newShift.venue} onChange={(e) => setNewShift({ ...newShift, venue: e.target.value })}
                    placeholder="e.g. Cubbon Park Gate 2"
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs text-zinc-400">Pay per Worker (₹)</label>
                  <input type="number" value={newShift.pay} onChange={(e) => setNewShift({ ...newShift, pay: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Workers Needed</label>
                  <input type="number" value={newShift.workers} onChange={(e) => setNewShift({ ...newShift, workers: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Category</label>
                  <select value={newShift.category} onChange={(e) => setNewShift({ ...newShift, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2.5 text-sm outline-none focus:border-emerald-500">
                    {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs text-zinc-300">
                <strong>Fee Preview:</strong> Total Worker Payout: ₹{(newShift.pay * newShift.workers).toLocaleString("en-IN")} •
                Platform Fee (15%): <span className="text-emerald-400 font-bold">₹{Math.round(newShift.pay * newShift.workers * 0.15).toLocaleString("en-IN")}</span>
              </div>

              <button type="submit" className="w-full rounded-xl bg-emerald-500 py-3 font-bold text-black hover:bg-emerald-400">
                Publish Shift to Bengaluru Map
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== PROFILE & WALLET ==================== */}
      {role === "profile" && (
        <div className="mx-auto w-full max-w-5xl px-6 py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-2xl font-extrabold text-emerald-400 border border-emerald-500/30">
                AS
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold">{profile.name}</h1>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" /> 18+ Verified
                  </span>
                </div>
                <p className="text-sm text-zinc-400">{profile.college} • {profile.zone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-black px-4 py-2">
              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
              <span className="font-bold">{profile.reliability}</span>
              <span className="text-xs text-zinc-500">Reliability Score</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <Wallet className="h-5 w-5 text-emerald-400 mb-2" />
              <div className="text-xs text-zinc-400">Total Earned (Demo)</div>
              <div className="text-3xl font-extrabold mt-1">₹{profile.totalEarned.toLocaleString("en-IN")}</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <CheckCircle2 className="h-5 w-5 text-sky-400 mb-2" />
              <div className="text-xs text-zinc-400">Completed Shifts</div>
              <div className="text-3xl font-extrabold mt-1">{profile.completedShifts}</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <Bookmark className="h-5 w-5 text-amber-400 mb-2" />
              <div className="text-xs text-zinc-400">Active Applications</div>
              <div className="text-3xl font-extrabold mt-1">{appliedIds.length}</div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-3">
              <h2 className="font-bold text-lg">Contact & UPI Settlement</h2>
              <div className="text-sm text-zinc-300 flex items-center gap-2"><Phone className="h-4 w-4 text-zinc-500" /> {profile.phone} <span className="text-[10px] text-emerald-400">(Masked until selected)</span></div>
              <div className="text-sm text-zinc-300 flex items-center gap-2"><Mail className="h-4 w-4 text-zinc-500" /> {profile.email}</div>
              <div className="text-sm text-zinc-300 flex items-center gap-2"><IndianRupee className="h-4 w-4 text-zinc-500" /> UPI ID: <strong className="text-white">{profile.upi}</strong></div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <h2 className="font-bold text-lg mb-3">Verified Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((sk) => (
                  <span key={sk} className="rounded-lg border border-zinc-700 bg-black px-3 py-1.5 text-xs font-medium text-zinc-200">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADMIN PANEL ==================== */}
      {role === "admin" && (
        <div className="mx-auto w-full max-w-6xl px-6 py-10 space-y-6">
          <h1 className="text-3xl font-extrabold">Admin & Finance Dashboard</h1>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="text-xs text-zinc-400">Live Open Shifts</div>
              <div className="text-3xl font-extrabold mt-1">{shifts.length}</div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="text-xs text-zinc-400">Total GTV on Board</div>
              <div className="text-3xl font-extrabold mt-1 text-emerald-400">
                ₹{shifts.reduce((a, b) => a + b.pay * b.workersNeeded, 0).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="text-xs text-zinc-400">Est. Platform Fee (15%)</div>
              <div className="text-3xl font-extrabold mt-1">
                ₹{Math.round(shifts.reduce((a, b) => a + b.pay * b.workersNeeded * 0.15, 0)).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="text-xs text-zinc-400">KYC Verified Orgs</div>
              <div className="text-3xl font-extrabold mt-1">100%</div>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-sm text-zinc-400">
            All demonstration metrics shown above are computed dynamically from live shifts in this session. Connect Supabase (`src/lib/supabase.ts`) to persist across users.
          </div>
        </div>
      )}
    </div>
  );
}
