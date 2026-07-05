"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ShieldCheck, Settings, LayoutDashboard, Smartphone } from "lucide-react";
import "./Navigation.css";

export default function Navigation() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Customer View", icon: Smartphone },
    { href: "/trace", label: "Agent Trace", icon: Activity },
    { href: "/guardrail", label: "Compliance", icon: ShieldCheck },
    { href: "/playbooks", label: "Playbooks", icon: Settings },
    { href: "/dashboard", label: "Analytics", icon: LayoutDashboard },
  ];

  return (
    <header className="nav-header">
      <div className="container nav-container flex items-center justify-between">
        <div className="nav-brand">
          <span className="brand-logo">SBI</span>
          <span className="brand-text">Sarathi <span className="text-sm font-normal text-muted ml-2">Prototype</span></span>
        </div>
        <nav className="nav-links flex gap-4">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link 
              key={href} 
              href={href}
              className={`nav-link flex items-center gap-2 ${pathname === href ? "active" : ""}`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
