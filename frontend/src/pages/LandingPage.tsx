// src/pages/LandingPage.tsx

import { BookOpen, Trophy, Target, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-150 w-150 -translate-x-1/2 rounded-full bg-gray-100 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
              F
            </div>
            <span className="text-lg font-semibold">Folio</span>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm text-gray-600 hover:text-black"
            >
              Features
            </a>

            <a
              href="#benefits"
              className="text-sm text-gray-600 hover:text-black"
            >
              Benefits
            </a>

            <a href="#about" className="text-sm text-gray-600 hover:text-black">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium">
              Sign In
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-black px-4 py-2 text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:pb-36 md:pt-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 shadow-sm">
              <Sparkles size={16} />
              Modern Reading Management Platform
            </div>

            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              Track every book.
              <br />
              Build better reading habits.
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600 md:text-xl">
              Organize your reading life, stay consistent, and turn every page
              into progress. Folio helps readers build meaningful habits through
              tracking, goals, insights, and achievements.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/register"
                className="group flex items-center gap-2 rounded-2xl bg-black px-6 py-4 text-white"
              >
                Start Tracking Free
              </Link>

              <Link
                to="/register"
                className="rounded-2xl border border-gray-200 px-6 py-4 font-medium hover:bg-gray-50"
              >
                Explore Platform
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-gray-100 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <p className="text-center text-sm uppercase tracking-[0.25em] text-gray-500">
            Designed for readers who take reading seriously
          </p>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="about" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">
                Why Folio
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Reading is more rewarding when progress is visible.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-gray-600">
              <p>
                Keep every book, review, goal, and reading session organized in
                one place.
              </p>

              <p>
                Understand your habits through meaningful insights and stay
                motivated with streaks, achievements, and XP progression.
              </p>

              <p>
                No clutter. No distractions. Just a clean system for serious
                readers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="bg-gray-50 py-28">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <BookOpen className="mb-5" size={28} />

            <h3 className="mb-3 text-2xl font-semibold">
              Organize Your Library
            </h3>

            <p className="text-gray-600">
              Keep books neatly categorized as To Be Read, Reading, Completed,
              or Did Not Finish.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <Target className="mb-5" size={28} />

            <h3 className="mb-3 text-2xl font-semibold">
              Stay Focused on Goals
            </h3>

            <p className="text-gray-600">
              Set yearly reading targets and measure progress automatically.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <Sparkles className="mb-5" size={28} />

            <h3 className="mb-3 text-2xl font-semibold">
              Learn From Your Habits
            </h3>

            <p className="text-gray-600">
              Gain insights from reading activity, completion trends, and
              personal statistics.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-8">
            <Trophy className="mb-5" size={28} />

            <h3 className="mb-3 text-2xl font-semibold">Stay Motivated</h3>

            <p className="text-gray-600">
              Earn XP, maintain streaks, unlock milestones, and make reading
              more engaging.
            </p>
          </div>
        </div>
      </section>

      {/* Gamification Highlight */}
      <section id="features" className="py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm">
            Reading Progress Meets Motivation
          </div>

          <h2 className="mt-8 text-4xl font-bold md:text-6xl">
            Every page counts.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Earn experience points, build reading streaks, level up, and stay
            consistent throughout the year. Folio turns reading into a rewarding
            long-term habit.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[40px] border border-gray-200 bg-gray-50 p-10 text-center md:p-16">
            <h2 className="text-4xl font-bold md:text-5xl">
              Start building your reading system today.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
              Track books, stay consistent, and make reading a habit you never
              lose.
            </p>

            <Link
              to="/register"
              className="mt-10 inline-block rounded-2xl bg-black px-7 py-4 text-white"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-gray-500 md:flex-row">
          <p>© 2026 Folio. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
