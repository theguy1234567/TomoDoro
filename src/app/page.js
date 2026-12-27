"use client";

import React from "react";
import Link from "next/link";

function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-20 md:py-32 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-component/40 text-primary text-sm mb-6">
            Your space to focus ✦
          </span>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight font-app">
            Less distraction.
            <span className="text-primary block">More intention.</span>
          </h2>

          <p className="text-lg text-foreground/70 mt-7 max-w-lg leading-relaxed">
            FocusQuest helps you build better focus habits, track your progress,
            and make every session count. One session at a time.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              href="/main"
              className="bg-primary text-white px-7 py-3.5 rounded-full font-medium hover:scale-105 transition"
            >
              Start focusing →
            </Link>

            <a
              href="#features"
              className="border border-primary/30 px-7 py-3.5 rounded-full hover:bg-primary/10 transition"
            >
              Explore features
            </a>
          </div>
        </div>

        {/* Timer Preview */}
        <div className="bg-component/30 border border-primary/20 rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="flex justify-between items-center mb-12">
            <span className="text-sm font-medium">FOCUS SESSION</span>
            <span className="bg-primary/15 text-primary px-3 py-1 rounded-full text-xs">
              Deep Work
            </span>
          </div>

          <div className="text-center py-8">
            <p className="text-7xl md:text-8xl font-app text-primary">25:00</p>
            <p className="text-foreground/60 mt-4">
              Your next breakthrough starts here.
            </p>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <span className="bg-primary text-white px-8 py-3 rounded-full">
              Start session
            </span>
            <span className="border border-primary/30 px-8 py-3 rounded-full">
              Reset
            </span>
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="bg-component/30 py-24 px-8 rounded-2xl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-3">WHAT YOU GET</p>
            <h2 className="text-4xl font-app font-bold">Make focus a habit.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⏱️",
                title: "Focus Timer",
                description:
                  "Work in dedicated sessions with customizable focus and break durations.",
              },
              {
                icon: "📊",
                title: "Track Progress",
                description:
                  "See your daily and monthly focus sessions and understand your habits.",
              },
              {
                icon: "🎨",
                title: "Your Workspace",
                description:
                  "Customize wallpapers, fonts, and themes to create your ideal focus environment.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-background rounded-2xl p-8 border border-primary/10 hover:border-primary/40 transition"
              >
                <span className="text-4xl">{feature.icon}</span>
                <h3 className="text-xl font-bold mt-6 mb-3">{feature.title}</h3>
                <p className="text-foreground/65 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Bottom CTA */}
      <section id="about" className="py-24 px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-app font-bold">
          Your focus. Your journey.
        </h2>

        <p className="text-foreground/60 mt-5 mb-9">
          Start small. Stay consistent. Make progress.
        </p>

        <Link
          href="/main"
          className="inline-block bg-primary text-white px-8 py-4 rounded-full hover:opacity-90 transition"
        >
          Get started →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/10 py-8 text-center text-sm text-foreground/50">
        © {new Date().getFullYear()} FocusQuest. Built for better focus.
      </footer>
    </main>
  );
}

export default Page;
