"use client";

import { useState } from "react";
import { ShieldCheck, MapPin, Clock, IndianRupee, CheckCircle2, ArrowRight, Users, Briefcase } from "lucide-react";

const DEMO_SHIFTS = [
  { id: 1, title: "Tech Summit Registration Desk", org: "Apex Events BLR", zone: "Hebbal", date: "Sat, 28 Dec", time: "9:00 AM – 5:00 PM", pay: 1000, workers: 8, pin: "4821" },
  { id: 2, title: "Product Launch Hospitality Crew", org: "Nova Brand Studio", zone: "Indiranagar", date: "Sun, 29 Dec", time: "4:00 PM – 10:00 PM", pay: 1200, workers: 5, pin: "7390" },
  { id: 3, title: "College Fest Crowd Management", org: "CampusPulse Live", zone: "Whitefield", date: "Fri, 03 Jan", time: "10:00 AM – 6:00 PM", pay: 900, workers: 12, pin: "2154" },
];

export default function ShiftBridgePage() {
  const [tab, setTab] = useState<"home" | "worker" | "organizer">("home");
  const [applied, setApplied] = useState<number[]>([]);
  const [pinInput, setPinInput] = useState("");
  const [checkedIn, setCheckedIn] = useState<number | null>(null);

  const handleApply = (id: number) => {
    if (!applied.includes(id)) setApplied([...applied, id]);
  };

  const handleCheckIn = (shift: typeof DEMO_SHIFTS[0]) => {
    if (pinInput === shift.pin) {
      setCheckedIn(shift.id);
      setPinInput("");
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <header className="sticky top-0 z-20 border-b border-zinc-800 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button onClick={() => setTab("home")} className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            SHIFTBRIDGE <span className="text-xs font-medium text-zinc-500">BENGALURU</span>
          </button>
          <nav className="flex items-center gap-2">
            <button onClick={() => setTab("worker")} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${tab === "worker" ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}>
              Find Shifts
            </button>
            <button onClick={() => setTab("organizer")} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${tab === "organizer" ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}>
              Hire Crew
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {tab === "home" && (
          <section className="space-y-12">
            <div className="max-w-3xl space-y-6 pt-6">
              <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Demo Mode • Bengaluru Pilot V1
              </span>
              <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                Connecting Talent. <span className="text-emerald-500">Powering Events.</span>
              </h1>
              <p className="text-lg text-zinc-400">
                A verified two-sided marketplace connecting Bengaluru event organizers with 18+ college students for transparent, short-term paid shifts.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button onClick={() => setTab("worker")} className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-black hover:bg-emerald-400">
                  Find Work <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => setTab("organizer")} className="rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 font-bold text-white hover:border-zinc-500">
                  Hire Workers
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <ShieldCheck className="mb-3 h-6 w-6 text-emerald-500" />
                <h3 className="font-bold">KYC Verified Organizers</h3>
                <p className="mt-1 text-sm text-zinc-400">Businesses are verified before publishing shifts. Zero spam or fake listings.</p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <Users className="mb-3 h-6 w-6 text-emerald-500" />
                <h3 className="font-bold">4-Digit PIN Check-In</h3>
                <p className="mt-1 text-sm text-zinc-400">Confirm real venue attendance on arrival with no paper sheets.</p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <IndianRupee className="mb-3 h-6 w-6 text-emerald-500" />
                <h3 className="font-bold">Direct UPI Payouts</h3>
                <p className="mt-1 text-sm text-zinc-400">Upfront INR pay with zero hidden worker fees or middlemen cuts.</p>
              </div>
            </div>
          </section>
        )}

        {tab === "worker" && (
          <section className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold">Open Bengaluru Shifts (Demo)</h2>
              <p className="text-sm text-zinc-400">18+ students only. Apply in one click and test check-in with the shift PIN shown below.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {DEMO_SHIFTS.map((shift) => {
                const isApplied = applied.includes(shift.id);
                const isChecked = checkedIn === shift.id;
                return (
                  <div key={shift.id} className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300">{shift.zone}</span>
                        <span className="font-bold text-emerald-400">₹{shift.pay}</span>
                      </div>
                      <h3 className="text-lg font-bold">{shift.title}</h3>
                      <p className="text-sm text-zinc-400">{shift.org} • {shift.workers} crew needed</p>
                      <div className="space-y-1 text-xs text-zinc-500">
                        <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {shift.zone}, Bengaluru</div>
                        <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {shift.date} • {shift.time}</div>
                      </div>
                    </div>
                    <div className="mt-6 space-y-3">
                      {!isApplied ? (
                        <button onClick={() => handleApply(shift.id)} className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-black hover:bg-emerald-400">
                          Apply Now
                        </button>
                      ) : isChecked ? (
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 py-2 text-sm font-semibold text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" /> Checked In
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-xs text-zinc-400">Applied! Demo check-in PIN: <span className="font-mono text-white">{shift.pin}</span></p>
                          <div className="flex gap-2">
                            <input
                              value={pinInput}
                              onChange={(e) => setPinInput(e.target.value)}
                              placeholder="Enter PIN"
                              className="w-full rounded-lg border border-zinc-700 bg-black px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
                            />
                            <button onClick={() => handleCheckIn(shift)} className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-bold text-black">
                              Verify
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "organizer" && (
          <section className="max-w-2xl space-y-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Briefcase className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Organizer Portal (Demo)</span>
            </div>
            <h2 className="text-3xl font-bold">Simple, transparent hiring.</h2>
            <p className="text-zinc-400">Verified organizers post shifts, confirm 18+ student crew, verify attendance via 4-digit PIN, and settle payouts directly via UPI.</p>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-4">
              <div className="flex justify-between border-b border-zinc-800 pb-3 text-sm">
                <span className="text-zinc-400">Example Shift Budget</span>
                <span className="font-bold">₹1,000</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-3 text-sm">
                <span className="text-zinc-400">Worker Direct UPI Payout (85%)</span>
                <span className="font-bold">₹850</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">ShiftBridge Platform Fee (15% Base)</span>
                <span className="font-bold text-emerald-400">₹150</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
