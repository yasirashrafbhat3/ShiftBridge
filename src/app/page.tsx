"use client";

import { useState, useMemo } from "react";
import {
  MapPin, Search, ShieldCheck, IndianRupee, Clock, Users,
  CheckCircle2, Star, Bookmark, BookmarkCheck, Plus,
  User, Phone, Mail, Wallet, ChevronRight, Globe, Layers
} from "lucide-react";

type Role = "worker" | "organizer" | "profile" | "admin";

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
    pin: "4821", urgency: "High",
    description: "Welcome attendees, scan QR passes, hand out event badges, and assist VIP speakers at the main reception.",
    requirements: ["18+ Age Verified", "Good English Communication", "Smartphone for QR Scan"]
  },
  {
    id: 2, title: "Product Launch Hospitality Crew", org: "Nova Brand Studio", zone: "Indiranagar",
    venue: "100 Feet Road, Indiranagar Club", lat: 12.9719, lng: 77.6412, date: "Sun, 29 Dec",
    time: "4:00 PM – 10:00 PM", hours: 6, pay: 1200, workersNeeded: 6, workersFilled: 4,
    category: "Launch", dressCode: "Formal Black Attire", perks: ["Dinner Included", "Same-Day UPI"],
    pin: "7390", urgency: "High",
    description: "Greet guests, manage entry list, escort media representatives, and coordinate backstage timing.",
    requirements: ["18+ Age Verified", "Groomed Presentation", "Punctual Arrival (3:30 PM)"]
  },
  {
    id: 3, title: "Concert Gate & Crowd Management", org: "PulseLive Bengaluru", zone: "Whitefield",
    venue: "Phoenix Marketcity Arena", lat: 12.9965, lng: 77.6961, date: "Fri, 03 Jan",
    time: "2:00 PM – 10:00 PM", hours: 8, pay: 1100, workersNeeded: 15, workersFilled: 9,
    category: "Concert", dressCode: "Provided Event T-Shirt", perks: ["Snacks + Dinner", "Travel Allowance"],
    pin: "2154", urgency: "Normal",
    description: "Ticket wristbanding, VIP lane queuing, stage perimeter support, and emergency exit guidance.",
    requirements: ["18+ Age Verified", "Comfortable Standing 8 hrs", "Team Player"]
  },
  {
    id: 4, title: "Startup Expo Booth Promoter", org: "VentureGrid India", zone: "Koramangala",
    venue: "4th Block, Koramangala Convention", lat: 12.9352, lng: 77.6245, date: "Sat, 04 Jan",
    time: "10:00 AM – 6:00 PM", hours: 8, pay: 950, workersNeeded: 8, workersFilled: 3,
    category: "Exhibition", dressCode: "Smart Casuals", perks: ["Lunch Included", "Referral Bonus"],
    pin: "6632", urgency: "Normal",
    description: "Engage expo visitors, explain product flyers, collect lead scans, and assist booth founders.",
    requirements: ["18+ Age Verified", "Confident Speaker", "Sales-Friendly Attitude"]
  },
  {
    id: 5, title: "Luxury Wedding Guest Escort", org: "RoyalKnot Planners", zone: "MG Road",
    venue: "The Taj West End Lawn", lat: 12.9847, lng: 77.5844, date: "Sun, 05 Jan",
    time: "5:00 PM – 11:00 PM", hours: 6, pay: 1400, workersNeeded: 12, workersFilled: 7,
    category: "Hospitality", dressCode: "Ethnic / Black Suit", perks: ["Buffet Dinner", "Same-Day UPI"],
    pin: "9045", urgency: "High",
    description: "Coordinate guest seating, hamper distribution, valet coordination, and VIP family hospitality.",
    requirements: ["18+ Age Verified", "Polite Hospitality Tone", "English/Kannada Preferred"]
  },
  {
    id: 6, title: "Retail Pop-Up Weekend Associate", org: "ThreadCraft Apparel", zone: "HSR Layout",
    venue: "27th Main Road, Sector 1", lat: 12.9121, lng: 77.6446, date: "Sat, 11 Jan",
    time: "11:00 AM – 7:00 PM", hours: 8, pay: 900, workersNeeded: 5, workersFilled: 2,
    category: "Retail", dressCode: "Clean Casuals", perks: ["Store Discount", "Lunch"],
    pin: "3188", urgency: "Normal",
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
  const [mapType, setMapType] = useState<"satellite" | "street">("satellite");
  const [activeShift, setActiveShift] = useState<Shift>(INITIAL_SHIFTS[0]);
  const [savedIds, setSavedIds] = useState<number[]>([2]);
  const [appliedIds, setAppliedIds] = useState<number[]>([1]);
  const [checkedInIds, setCheckedInIds] = useState<number[]>([]);
  const [pinInput, setPinInput] = useState("");
  const [toast, setToast] = useState<string | null>(null);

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
    setSavedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    notify(savedIds.includes(id) ? "Removed from saved shifts" : "Saved to your favorites!");
  };

  const handleApply = (shift: Shift) => {
    if (!appliedIds.includes(shift.id)) {
      setAppliedIds([...appliedIds, shift.id]);
      notify(`Applied for ${shift.title}! Check-in PIN ready.`);
    }
  };

  const handlePinCheckIn = (shift: Shift) => {
    if (pinInput.trim() === shift.pin) {
      setCheckedInIds([...checkedInIds, shift.id]);
      setPinInput("");
      notify("Attendance verified! Have a great shift.");
    } else {
      notify(`Demo PIN for this shift is ${shift.pin}`);
    }
  };

  const handlePostShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShift.title || !newShift.venue) return notify("Please add title and venue.");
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
      pin: String(Math.floor(1000 + Math.random() * 9000)), urgency: "High",
      description: "Live shift posted via ShiftBridge Organizer Portal.", requirements: ["18+ Age Verified"]
    };
    setShifts([created, ...shifts]);
    setActiveShift(created);
    setRole("worker");
    setNewShift({ ...newShift, title: "", venue: "" });
    notify("Shift published live on the Satellite Map!");
  };

  // Real Google Maps Embed (Satellite View = t=k, Street View = t=m) — Zero API Key needed!
  const mapEmbedUrl = `https://maps.google.com/maps?q=${activeShift.lat},${activeShift.lng}&t=${mapType === "satellite" ? "k" : "m"}&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 flex flex-col">
      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-[#0058A3] px-5 py-3 text-sm font-bold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#FFDA1A]" /> {toast}
        </div>
      )}

      {/* BRIGHT IKEA-STYLE HEADER */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6">
          <button onClick={() => setRole("worker")} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFDA1A] font-black text-[#0058A3] shadow-sm text-lg">
              SB
            </span>
            <div className="text-left leading-tight">
              <div className="text-base font-black tracking-tight text-[#0058A3]">SHIFTBRIDGE</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Bengaluru Event Gigs</div>
            </div>
          </button>

          <nav className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1">
            {[
              { id: "worker", label: "Explore Map", icon: Globe },
              { id: "organizer", label: "Post Shift", icon: Plus },
              { id: "profile", label: "My Profile", icon: User },
              { id: "admin", label: "Admin", icon: ShieldCheck },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setRole(item.id as Role)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  role === item.id
                    ? "bg-[#0058A3] text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-[#0058A3]"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ==================== EXPLORE + REAL SATELLITE MAP ==================== */}
      {role === "worker" && (
        <div className="flex flex-1 flex-col">
          {/* FRIENDLY FILTER BAR */}
          <div className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6 shadow-sm">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events, venues, or organizers..."
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm font-medium outline-none focus:border-[#0058A3] focus:bg-white"
                />
              </div>

              <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#0058A3]">
                {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
              </select>

              <select value={selectedCat} onChange={(e) => setSelectedCat(e.target.value)}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#0058A3]">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
              </select>

              <select value={minPay} onChange={(e) => setMinPay(Number(e.target.value))}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#0058A3]">
                <option value={0}>Any Pay</option>
                <option value={900}>₹900+ / shift</option>
                <option value={1000}>₹1,000+ / shift</option>
                <option value={1200}>₹1,200+ / shift</option>
              </select>

              <button
                onClick={() => setMapType(mapType === "satellite" ? "street" : "satellite")}
                className="flex items-center gap-1.5 rounded-full bg-[#FFDA1A] px-4 py-2 text-xs font-extrabold text-[#0058A3] shadow-sm hover:brightness-95"
              >
                <Layers className="h-4 w-4" />
                {mapType === "satellite" ? "Satellite View: ON" : "Switch to Satellite"}
              </button>
            </div>
          </div>

          {/* SPLIT VIEW: CARDS + LIVE SATELLITE MAP */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:flex-row">
            {/* LEFT: BRIGHT, FRIENDLY SHIFT CARDS */}
            <div className="lg:w-[44%] border-r border-slate-200 bg-[#FAF9F6] p-4 sm:p-5 space-y-3 overflow-y-auto lg:max-h-[calc(100vh-134px)]">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-bold text-slate-600">
                  <span className="text-[#0058A3]">{filteredShifts.length}</span> verified shifts ready in Bengaluru
                </p>
                <span className="rounded-full bg-[#FFDA1A]/40 px-2.5 py-0.5 text-[11px] font-bold text-slate-800">
                  Click any card to fly map →
                </span>
              </div>

              {filteredShifts.map((s) => {
                const isActive = activeShift?.id === s.id;
                const isApplied = appliedIds.includes(s.id);
                const isChecked = checkedInIds.includes(s.id);
                const isSaved = savedIds.includes(s.id);
                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveShift(s)}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all bg-white ${
                      isActive
                        ? "border-[#0058A3] ring-2 ring-[#0058A3]/15 shadow-lg"
                        : "border-slate-200 hover:border-[#0058A3]/50 shadow-sm hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#E8F1FA] px-2.5 py-0.5 text-[11px] font-bold text-[#0058A3]">{s.zone}</span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">{s.category}</span>
                          {s.urgency === "High" && (
                            <span className="rounded-full bg-[#FFDA1A] px-2.5 py-0.5 text-[11px] font-extrabold text-slate-900">Hot Shift</span>
                          )}
                        </div>
                        <h3 className="mt-2.5 text-base font-extrabold text-slate-900">{s.title}</h3>
                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <ShieldCheck className="h-3.5 w-3.5" /> {s.org}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="rounded-xl bg-[#0058A3] px-3 py-1.5 text-base font-black text-white">
                          ₹{s.pay}
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleSave(s.id); }}
                          className="mt-2 text-slate-400 hover:text-[#0058A3]"
                        >
                          {isSaved ? <BookmarkCheck className="h-5 w-5 text-[#0058A3]" /> : <Bookmark className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-[#0058A3]" /> {s.date} • {s.time}</span>
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5 text-[#0058A3]" /> {s.workersFilled}/{s.workersNeeded} filled</span>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {s.perks.map((p) => (
                          <span key={p} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">{p}</span>
                        ))}
                      </div>
                      {isChecked ? (
                        <span className="text-xs font-extrabold text-emerald-600">Checked In ✓</span>
                      ) : isApplied ? (
                        <span className="text-xs font-extrabold text-[#0058A3]">Applied ✓</span>
                      ) : (
                        <span className="flex items-center text-xs font-bold text-[#0058A3]">View <ChevronRight className="h-4 w-4" /></span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT: REAL SATELLITE MAP + SELECTED SHIFT CARD */}
            <div className="flex-1 flex flex-col lg:max-h-[calc(100vh-134px)] bg-white">
              <div className="relative h-[380px] lg:h-[58%] w-full border-b border-slate-200 bg-slate-100">
                <iframe
                  title="ShiftBridge Satellite Map"
                  src={mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0058A3] shadow-lg">
                  <MapPin className="h-4 w-4 text-[#0058A3]" />
                  <span>{activeShift.venue}, {activeShift.zone}</span>
                </div>
              </div>

              {/* SELECTED SHIFT DETAILS */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" /> KYC Verified • {activeShift.org}
                    </span>
                    <h2 className="mt-2 text-2xl font-black text-slate-900">{activeShift.title}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-600">
                      <MapPin className="h-4 w-4 text-[#0058A3]" /> {activeShift.venue}, {activeShift.zone} • {activeShift.date}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#FFDA1A] px-5 py-3 text-right shadow-sm">
                    <div className="text-2xl font-black text-[#0058A3]">₹{activeShift.pay}</div>
                    <div className="text-[11px] font-bold text-slate-800">Direct UPI • ₹{Math.round(activeShift.pay / activeShift.hours)}/hr</div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">{activeShift.description}</p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#FAF9F6] p-3.5 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">Dress Code</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{activeShift.dressCode}</div>
                  </div>
                  <div className="rounded-2xl bg-[#FAF9F6] p-3.5 border border-slate-200">
                    <div className="text-[11px] font-bold uppercase text-slate-500">Requirements</div>
                    <div className="mt-1 text-xs font-semibold text-slate-700">{activeShift.requirements.join(" • ")}</div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {!appliedIds.includes(activeShift.id) ? (
                    <button
                      onClick={() => handleApply(activeShift)}
                      className="rounded-full bg-[#0058A3] px-7 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#004480]"
                    >
                      Apply Now — Free
                    </button>
                  ) : checkedInIds.includes(activeShift.id) ? (
                    <div className="flex items-center gap-2 rounded-full bg-emerald-100 px-5 py-2.5 text-sm font-extrabold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" /> Venue Attendance Verified!
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        value={pinInput}
                        onChange={(e) => setPinInput(e.target.value)}
                        placeholder={`Enter PIN (${activeShift.pin})`}
                        className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#0058A3]"
                      />
                      <button
                        onClick={() => handlePinCheckIn(activeShift)}
                        className="rounded-full bg-[#FFDA1A] px-5 py-2.5 text-sm font-extrabold text-[#0058A3] hover:brightness-95"
                      >
                        Verify PIN
                      </button>
                    </div>
                  )}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeShift.lat},${activeShift.lng}`}
                    target="_blank" rel="noreferrer"
                    className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-[#0058A3] hover:text-[#0058A3]"
                  >
                    Open Full Map ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ORGANIZER POST SHIFT ==================== */}
      {role === "organizer" && (
        <div className="mx-auto w-full max-w-3xl px-6 py-10">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-block rounded-full bg-[#FFDA1A] px-3 py-1 text-xs font-extrabold text-[#0058A3]">
              Organizer Portal • KYC Verified
            </span>
            <h1 className="mt-3 text-3xl font-black text-slate-900">Post a New Event Shift</h1>
            <p className="mt-1 text-sm text-slate-600">Your event appears immediately on the Bengaluru satellite map.</p>

            <form onSubmit={handlePostShift} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-slate-600">Shift Title</label>
                  <input required value={newShift.title} onChange={(e) => setNewShift({ ...newShift, title: e.target.value })}
                    placeholder="e.g. Marathon Water Station Crew"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#0058A3] focus:bg-white" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">Organization Name</label>
                  <input required value={newShift.org} onChange={(e) => setNewShift({ ...newShift, org: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#0058A3] focus:bg-white" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-slate-600">Bengaluru Zone</label>
                  <select value={newShift.zone} onChange={(e) => setNewShift({ ...newShift, zone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#0058A3]">
                    {ZONES.filter((z) => z !== "All Zones").map((z) => <option key={z} value={z}>{z}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">Venue Address</label>
                  <input required value={newShift.venue} onChange={(e) => setNewShift({ ...newShift, venue: e.target.value })}
                    placeholder="e.g. Cubbon Park Gate 2"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#0058A3] focus:bg-white" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-bold text-slate-600">Pay / Worker (₹)</label>
                  <input type="number" value={newShift.pay} onChange={(e) => setNewShift({ ...newShift, pay: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold outline-none focus:border-[#0058A3]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">Workers Needed</label>
                  <input type="number" value={newShift.workers} onChange={(e) => setNewShift({ ...newShift, workers: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold outline-none focus:border-[#0058A3]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600">Category</label>
                  <select value={newShift.category} onChange={(e) => setNewShift({ ...newShift, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#0058A3]">
                    {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-[#E8F1FA] p-4 text-sm text-[#0058A3] font-semibold">
                Worker Payouts: ₹{(newShift.pay * newShift.workers).toLocaleString("en-IN")} •
                Platform Fee (15%): <span className="font-black">₹{Math.round(newShift.pay * newShift.workers * 0.15).toLocaleString("en-IN")}</span>
              </div>

              <button type="submit" className="w-full rounded-full bg-[#0058A3] py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#004480]">
                Publish Shift to Satellite Map
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== PROFILE & WALLET ==================== */}
      {role === "profile" && (
        <div className="mx-auto w-full max-w-5xl px-6 py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFDA1A] text-2xl font-black text-[#0058A3]">AS</div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900">Arjun Sharma</h1>
                  <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-700">18+ Verified</span>
                </div>
                <p className="text-sm font-medium text-slate-600">Atria Institute of Technology • Hebbal, Bengaluru</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-[#FAF9F6] border border-slate-200 px-4 py-2 font-bold">
              <Star className="h-4 w-4 text-amber-500 fill-amber-400" /> 4.8 Reliability
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-[#0058A3] p-6 text-white shadow-sm">
              <Wallet className="h-6 w-6 text-[#FFDA1A] mb-2" />
              <div className="text-xs font-semibold text-blue-100">Total Earned (Demo)</div>
              <div className="text-3xl font-black mt-1">₹15,400</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 mb-2" />
              <div className="text-xs font-semibold text-slate-500">Completed Shifts</div>
              <div className="text-3xl font-black mt-1 text-slate-900">14</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <Bookmark className="h-6 w-6 text-[#0058A3] mb-2" />
              <div className="text-xs font-semibold text-slate-500">Active Applications</div>
              <div className="text-3xl font-black mt-1 text-slate-900">{appliedIds.length}</div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADMIN ==================== */}
      {role === "admin" && (
        <div className="mx-auto w-full max-w-6xl px-6 py-10 space-y-6">
          <h1 className="text-3xl font-black text-slate-900">Admin Overview</h1>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Live Shifts</div>
              <div className="text-3xl font-black mt-1 text-[#0058A3]">{shifts.length}</div>
            </div>
            <div className="rounded-3xl bg-[#FFDA1A] p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-800">Total GTV on Board</div>
              <div className="text-3xl font-black mt-1 text-[#0058A3]">
                ₹{shifts.reduce((a, b) => a + b.pay * b.workersNeeded, 0).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Est. Fee (15%)</div>
              <div className="text-3xl font-black mt-1 text-emerald-700">
                ₹{Math.round(shifts.reduce((a, b) => a + b.pay * b.workersNeeded * 0.15, 0)).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-xs font-bold text-slate-500">KYC Verified</div>
              <div className="text-3xl font-black mt-1 text-slate-900">100%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
