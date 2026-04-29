"use client";

import { useState } from "react";
import Link from "next/link";

import { 
  Cube, 
  TrendUp, 
  Warning, 
  Warehouse, 
  ChartBar, 
  ArrowRight, 
  CheckCircle, 
  Users, 
  ArrowsClockwise 
} from "@phosphor-icons/react";

const Icons = {
  Box: () => <Cube size={24} weight="duotone" />,
  TrendUp: () => <TrendUp size={20} weight="bold" />,
  AlertTriangle: () => <Warning size={20} weight="duotone" />,
  Warehouse: () => <Warehouse size={20} weight="duotone" />,
  BarChart: () => <ChartBar size={20} weight="duotone" />,
  ArrowRight: () => <ArrowRight size={18} weight="bold" />,
  CheckCircle: () => <CheckCircle size={20} weight="duotone" />,
  Users: () => <Users size={20} weight="duotone" />,
  RefreshCw: () => <ArrowsClockwise size={20} weight="duotone" />,
};


export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-investa-bg text-investa-text-light font-sans relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-investa-primary-dark/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[600px] h-[600px] rounded-full bg-investa-accent/10 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2.5 bg-investa-primary-dark/20 rounded-xl border border-investa-primary-dark/30 text-investa-primary group-hover:scale-105 transition-transform duration-300">
            <Icons.Box />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-400">
            Investa
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-investa-text-muted">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="/inventory" className="hover:text-white transition-colors">Inventory</Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <Link href="/settings" className="hover:text-white transition-colors">Settings</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/sign-in" 
            className="text-sm font-medium text-investa-text-muted hover:text-white transition-colors px-4 py-2"
          >
            Sign In
          </Link>
          <Link 
            href="/dashboard" 
            className="text-sm font-medium bg-gradient-to-r from-investa-primary-dark to-investa-secondary hover:opacity-90 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] border border-white/10"
          >
            Launch App
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 text-center md:text-left flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-investa-primary/10 border border-investa-primary/25 text-xs font-semibold text-investa-primary tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-investa-primary animate-pulse"></span>
            Intelligence-Driven Supply Chain
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] text-white">
            Inventory <span className="bg-clip-text text-transparent bg-gradient-to-r from-investa-primary via-investa-secondary to-investa-accent">Management</span> Reimagined
          </h1>
          
          <p className="text-lg text-investa-text-muted max-w-xl leading-relaxed">
            Eliminate stockouts, optimize capital, and scale confidently. Investa bridges the gap between operations and finance with predictive restocking tools.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
            <Link 
              href="/inventory" 
              className="group flex items-center gap-2 bg-white text-slate-950 font-semibold px-6 py-3.5 rounded-xl hover:bg-slate-100 hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-white/5"
            >
              Manage Inventory
              <span className="group-hover:translate-x-1 transition-transform">
                <Icons.ArrowRight />
              </span>
            </Link>
            <Link 
              href="/add-product" 
              className="w-full sm:w-auto text-center font-semibold bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 hover:border-slate-600 backdrop-blur-md px-6 py-3.5 rounded-xl transition-all hover:scale-[1.02]"
            >
              Add New Product
            </Link>
          </div>
        </div>

        {/* Interactive Dashboard Mockup */}
        <div className="flex-1 w-full max-w-xl relative">
          {/* Glassmorphism Frame */}
          <div className="bg-slate-900/40 border border-slate-800/80 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl shadow-indigo-500/10">
            {/* Header / Tabs */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-700" />
                <div className="w-3 h-3 rounded-full bg-slate-700" />
                <div className="w-3 h-3 rounded-full bg-slate-700" />
              </div>
              <div className="flex bg-slate-950/60 p-1 rounded-lg border border-slate-800">
                {["overview", "analytics"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize transition-all ${
                      activeTab === tab 
                        ? "bg-slate-800 text-white shadow-sm" 
                        : "text-investa-text-muted hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "overview" ? (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 group hover:border-investa-primary/30 transition-all duration-300">
                    <div className="flex items-center justify-between text-investa-text-muted mb-2">
                      <span className="text-xs font-medium">Total Assets</span>
                      <span className="text-investa-accent bg-investa-accent/10 p-1 rounded text-xs font-bold flex items-center gap-0.5">
                        <Icons.TrendUp /> 12%
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white">$1.28M</div>
                  </div>

                  <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 group hover:border-investa-primary/30 transition-all duration-300">
                    <div className="flex items-center justify-between text-investa-text-muted mb-2">
                      <span className="text-xs font-medium">Active Stock</span>
                      <span className="text-investa-primary bg-investa-primary/10 p-1 rounded text-xs font-bold flex items-center gap-0.5">
                        <Icons.Warehouse />
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white">14,230</div>
                  </div>

                  <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 group hover:border-investa-primary/30 transition-all duration-300">
                    <div className="flex items-center justify-between text-investa-text-muted mb-2">
                      <span className="text-xs font-medium">Fulfillment Rate</span>
                      <span className="text-investa-accent bg-investa-accent/10 p-1 rounded text-xs font-bold flex items-center gap-0.5">
                        <Icons.CheckCircle />
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white">98.4%</div>
                  </div>

                  <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 group hover:border-red-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between text-investa-text-muted mb-2">
                      <span className="text-xs font-medium">Low Stock</span>
                      <span className="text-red-400 bg-red-500/10 p-1 rounded text-xs font-bold flex items-center gap-0.5 animate-pulse">
                        <Icons.AlertTriangle /> 8
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white">Action Needed</div>
                  </div>
                </div>

                {/* SVG Chart Preview */}
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                  <div className="text-xs font-medium text-investa-text-muted mb-3 flex items-center justify-between">
                    <span>Capital Efficiency</span>
                    <span className="text-[10px] text-investa-text-muted/60">Jan - Apr</span>
                  </div>
                  <div className="h-28 flex items-end justify-between gap-2 px-2 pt-4">
                    {[35, 45, 60, 40, 75, 90, 85].map((val, idx) => (
                      <div key={idx} className="w-full flex flex-col items-center gap-1 group">
                        <div 
                          style={{ height: `${val}%` }} 
                          className="w-full bg-gradient-to-t from-investa-primary-dark/30 to-investa-primary/80 group-hover:to-indigo-400 rounded-t transition-all duration-500" 
                        />
                        <span className="text-[9px] text-investa-text-muted/60">M{idx+1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-6 text-center text-investa-text-muted">
                <div className="flex justify-center text-investa-primary mb-2 animate-bounce">
                  <Icons.BarChart />
                </div>
                <div className="text-sm font-semibold text-investa-text-light">Predictive Analytics Mode</div>
                <p className="text-xs text-investa-text-muted/80 max-w-sm mx-auto">
                  Powered by advanced machine learning models to forecast upcoming inventory dips and seasonal consumer shifts.
                </p>
                <div className="mt-4 inline-block h-1 w-24 bg-gradient-to-r from-investa-primary to-investa-secondary rounded-full"></div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 bg-slate-950/40 border-t border-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-white">Built for High-Growth Operations</h2>
            <p className="text-investa-text-muted">Everything you need to automate your product lifecycle from procurement to fulfillment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-4 hover:border-slate-700/80 hover:translate-y-[-4px] transition-all duration-300">
              <div className="p-3 bg-investa-primary/10 rounded-xl border border-investa-primary/25 text-investa-primary inline-block">
                <Icons.RefreshCw />
              </div>
              <h3 className="text-lg font-bold text-white">Real-Time Sync</h3>
              <p className="text-investa-text-muted text-sm leading-relaxed">Instantly sync your inventory across multiple warehouses, retail storefronts, and online platforms.</p>
            </div>

            <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-4 hover:border-slate-700/80 hover:translate-y-[-4px] transition-all duration-300">
              <div className="p-3 bg-investa-secondary/10 rounded-xl border border-investa-secondary/25 text-investa-secondary inline-block">
                <Icons.AlertTriangle />
              </div>
              <h3 className="text-lg font-bold text-white">Automated Reordering</h3>
              <p className="text-investa-text-muted text-sm leading-relaxed">Set minimum stock levels and let Investa intelligently generate purchase orders for vendors.</p>
            </div>

            <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-4 hover:border-slate-700/80 hover:translate-y-[-4px] transition-all duration-300">
              <div className="p-3 bg-investa-accent/10 rounded-xl border border-investa-accent/25 text-investa-accent inline-block">
                <Icons.Users />
              </div>
              <h3 className="text-lg font-bold text-white">Collaborative Access</h3>
              <p className="text-investa-text-muted text-sm leading-relaxed">Assign role-based permissions to team members, from floor pickers to financial auditors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-900 py-12 text-slate-600 text-center text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>&copy; {new Date().getFullYear()} Investa Technologies Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-400">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


