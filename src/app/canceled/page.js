// src/app/canceled/page.js
import Link from "next/link";

export default function CanceledPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] font-['Georgia',_serif] text-[#e8e6e1]">
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        
        {/* Cancel Icon */}
        <div className="w-20 h-20 mb-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <svg className="w-10 h-10 text-[#888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-[2.5rem] md:text-[3rem] font-normal text-white tracking-[-0.03em] text-center mb-4 leading-[1.05]">
          Order Canceled
        </h1>

        {/* Message */}
        <p className="text-base md:text-lg text-[#a0a0a0] text-center max-w-md mb-10 leading-relaxed">
          Your order was canceled. No charges were made. If you'd like to purchase{" "}
          <em className="text-[#c5c3be]">Paper Jumpsuit</em>, you can try again.
        </p>

        {/* Return Button */}
        <Link
          href="/"
          className="inline-block bg-white text-[#0d0d0d] text-sm tracking-[0.2em] uppercase font-sans font-semibold px-10 py-4 hover:bg-[#e8e6e1] transition-colors duration-200"
        >
          Return Home
        </Link>
      </section>
    </main>
  );
}