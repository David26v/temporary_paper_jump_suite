// src/app/success/page.js
import Link from "next/link";
import Image from "next/image";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] font-['Georgia',_serif] text-[#e8e6e1]">
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        
        {/* Success Icon */}
        <div className="w-20 h-20 mb-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-[2.5rem] md:text-[3rem] font-normal text-white tracking-[-0.03em] text-center mb-4 leading-[1.05]">
          Order Confirmed
        </h1>

        {/* Message */}
        <p className="text-base md:text-lg text-[#a0a0a0] text-center max-w-md mb-8 leading-relaxed">
          Thank you for purchasing <em className="text-[#c5c3be]">Paper Jumpsuit</em>. 
          You'll receive a confirmation email shortly with your order details.
        </p>

        {/* What's Next Box */}
        <div className="w-full max-w-md mb-10 p-6 bg-[#111] border border-white/10 rounded-sm">
          <h2 className="text-[11px] tracking-[0.3em] uppercase text-[#666] mb-4 font-sans">
            What Happens Next
          </h2>
          <ul className="space-y-2.5 text-[#b5b3ae] text-[0.9375rem] leading-relaxed">
            <li className="flex items-baseline">
              <span className="text-[#555] mr-3 font-sans">—</span>
              <span>Your book will be printed within 24 hours</span>
            </li>
            <li className="flex items-baseline">
              <span className="text-[#555] mr-3 font-sans">—</span>
              <span>Shipping takes 3-5 business days</span>
            </li>
            <li className="flex items-baseline">
              <span className="text-[#555] mr-3 font-sans">—</span>
              <span>You'll receive tracking information via email</span>
            </li>
          </ul>
        </div>

        {/* Return Button */}
        <Link
          href="/"
          className="inline-block bg-white text-[#0d0d0d] text-sm tracking-[0.2em] uppercase font-sans font-semibold px-10 py-4 hover:bg-[#e8e6e1] transition-colors duration-200"
        >
          Return Home
        </Link>

        {/* Small tagline at bottom */}
        <p className="mt-12 text-[#666] text-sm tracking-wide italic">
          Real defendants. Real rulings. Real consequences.
        </p>
      </section>
    </main>
  );
}