import './App.css';
import { FallingPattern } from '@/components/ui/falling-pattern';
import { SmokeCursor } from '@/components/ui/smoke-cursor';
import { ParallaxHeader } from '@/components/ui/parallax-header';
import FounderHeroSection from '@/components/sections/founder-hero';
import Component from '@/components/ui/sticky-scroll';
import { NavBar } from '@/components/ui/tubelight-navbar';
import  GlowingEffectDemo  from '@/components/sections/glowing-cards';
import ContactForm  from '@/components/ui/contact-form';
import ThemeToggle from '@/components/ui/theme-toggle';
import { Home, User, Briefcase, FileText, Mail } from 'lucide-react';

function HomePage() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'About', url: '#about', icon: User },
    { name: 'Projects', url: '#projects', icon: Briefcase },
    { name: 'Services', url: '#services', icon: Briefcase },
    { name: 'Contact', url: '#contact', icon: Mail }
  ];

  return (
    <>
      {/* Smoke Cursor Effect */}
      <SmokeCursor />

      {/* Navbar */}
      <NavBar items={navItems} />

      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Fixed Falling Pattern background */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <FallingPattern 
          color="#6366f1"
          duration={120}
          blurIntensity="0.8em"
          density={1.2}
          className="[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"
        />
      </div>

      {/* Scrollable content */}
      <div className="relative z-10">
        {/* Parallax Header */}
        <div id="home">
          <ParallaxHeader />
        </div>

        {/* Founder Hero Section */}
        <div id="about">
          <FounderHeroSection />
        </div>
        
        {/* Sticky Scroll Gallery Section */}
        <div id="projects">
          <Component />
        </div>

        {/* Glowing Cards Section */}
        <div id="services">
          <GlowingEffectDemo />
        </div>

        {/* Contact Form Section */}
        <div id="contact">
          <ContactForm 
            title="Get In Touch"
            description="Have a project in mind? Let's discuss how Dsquare Constructions can bring your vision to life with quality, precision, and integrity."
            phone="+91 98765 43210"
            email="info@dsquareconstructions.com"
            web={{ label: "dsquareconstructions.com", url: "https://dsquareconstructions.com" }}
          />
        </div>
      </div>
    </>
  );
}

export default HomePage;
