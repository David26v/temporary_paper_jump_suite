"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const handleBuyClick = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: 1 }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      alert("Error. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0d0d0d] font-['Georgia',_serif] text-[#e8e6e1]">

      {/* Hero Section */}
      <section className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-20">
        <div className="w-full max-w-[260px] md:max-w-[300px] mb-10 relative">
          <div className="absolute -inset-8 bg-white/[0.03] blur-3xl" />
          <Image
            src="/book-cover.png"
            alt="Paper Jumpsuit Book Cover"
            width={300}
            height={450}
            className="w-full h-auto shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] border border-white/10"
            priority
          />
        </div>

        <h1 className="text-[2.5rem] md:text-[3.25rem] font-normal text-white tracking-[-0.03em] text-center mb-3 leading-[1.05]">
          Paper Jumpsuit
        </h1>

        <p className="text-base md:text-lg text-[#a0a0a0] text-center max-w-sm mb-10 leading-relaxed italic">
          A raw, unfiltered look inside the U.S. federal justice system
        </p>

        <button
          onClick={handleBuyClick}
          disabled={isLoading}
          className="inline-block bg-[#ddb400] text-[#0d0d0d] text-sm tracking-[0.2em] uppercase font-sans font-semibold px-10 py-4 hover:bg-[#e8e6e1] transition-colors duration-200 disabled:opacity-50"
        >
          {isLoading ? "Loading..." : "Buy the Book"}
        </button>
      </section>

      {/* Teaser Section */}
      <section className="py-14 px-6 border-t border-white/10">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-[1.0625rem] md:text-lg text-[#c5c3be] leading-[1.85]">
            <em>Paper Jumpsuit</em> takes you inside the real federal justice
            system — inside courtrooms, inside prisons, and inside the minds of
            the people running both. It exposes what actually happens behind
            closed doors, told by someone who survived the system, mastered it,
            and knows how to fix it.{" "}
            <span className="text-white font-medium">
              This isn't theory — it's war stories, case law, and survival.
            </span>
          </p>
        </div>
      </section>

      {/* The System Section */}
      <section className="py-14 px-6 border-t border-white/10 bg-[#111]">
        <div className="max-w-md mx-auto">
          <h2 className="text-[11px] tracking-[0.3em] uppercase text-[#666] mb-6 text-center font-sans">
            A System Where
          </h2>
          <ul className="space-y-3 text-[#b5b3ae] text-[1rem] leading-relaxed list-disc pl-6">
            <li>Lawyers sell the dream of a defense but fail to deliver</li>
            <li>Judges bend or ignore the law when it suits them</li>
            <li>Post-conviction rights exist on paper but not in practice</li>
            <li>The Bureau of Prisons wastes taxpayer dollars pretending to rehabilitate</li>
          </ul>
        </div>
      </section>

      {/* Inside the Book Section */}
      <section className="py-14 px-6 border-t border-white/10">
        <div className="max-w-md mx-auto">
          <h2 className="text-[11px] tracking-[0.3em] uppercase text-[#666] mb-6 text-center font-sans">
            Inside the Book
          </h2>
          <ul className="space-y-3 text-[#b5b3ae] text-[1rem] leading-relaxed list-disc pl-6">
            <li>Real case examples exposing systemic failures and abuse</li>
            <li>Judicial incompetence disguised as authority</li>
            <li>A reform blueprint: parole revival, appellate access, oversight</li>
            <li>QR codes linking directly to real court filings</li>
          </ul>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-12 px-6 border-t border-white/10 bg-[#111]">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-[#888] text-base tracking-wide leading-relaxed">
            Part memoir. Part legal handbook. Part battle manual.
          </p>
          <p className="text-white text-base mt-3 font-medium tracking-wide">
            Real defendants. Real rulings. Real consequences.
          </p>
        </div>
      </section>

      {/* Author Micro-Bio */}
      <section className="py-14 px-6 border-t border-white/10">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden grayscale opacity-80">
            <Image
              src="/author.avif"
              alt="Michael F. Schulze"
              width={120}
              height={120}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-base font-medium text-white mb-2 tracking-tight">
          
          </h3>
          <p className="text-[#888] leading-relaxed text-base max-w-md mx-auto">
            Michael F. Schulze spent two decades studying law in federal prison and developed a level of legal comprehension and writing that few judges and attorneys ever achieve.
          </p>
        </div>
      </section>

      {/* Second Buy Button */}
      <section className="py-12 px-6 border-t border-white/10 bg-[#111]">
        <div className="text-center">
          <button
            onClick={handleBuyClick}
            disabled={isLoading}
            className="inline-block bg-[#ddb400] text-[#0d0d0d] text-sm tracking-[0.2em] uppercase font-sans font-semibold px-10 py-4 hover:bg-[#e8e6e1] transition-colors duration-200 disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Buy Paper Jumpsuit"}
          </button>
        </div>
      </section>

    </main>
  );
}
