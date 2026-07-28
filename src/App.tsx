import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  FileText, 
  Lock, 
  Bot, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  MessageSquare, 
  Database, 
  Calculator, 
  PenTool, 
  PlayCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  ArrowDown, 
  Check, 
  X,
  Sparkles,
  HelpCircle,
  Clock,
  Download
} from 'lucide-react';

export default function App() {
  // Mobile Sticky Bar state
  const [showStickyBar, setShowStickyBar] = useState(false);
  
  // Accordion open states
  const [openObjections, setOpenObjections] = useState<Record<number, boolean>>({ 0: true });
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });

  // Interactive ROI Calculator State
  const [purchasePrice, setPurchasePrice] = useState<number>(500000);
  const [negotiatedRate, setNegotiatedRate] = useState<number>(2.5);
  const [priceDrop, setPriceDrop] = useState<number>(15000);
  const [repairCredit, setRepairCredit] = useState<number>(4000);
  const [sellerConcession, setSellerConcession] = useState<number>(6500);

  // Modal checkout state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState({ name: 'The Core Fiduciary Onboarding System™', price: '$49.00' });

  // Calculations for ROI
  const representativeFee = (purchasePrice * negotiatedRate) / 100;
  const totalValueSecured = priceDrop + repairCredit + sellerConcession;
  const netSavings = totalValueSecured - representativeFee;
  const roiYield = representativeFee > 0 ? ((totalValueSecured - representativeFee) / representativeFee) * 100 : 0;

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA on mobile after scrolling past 400px
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleObjection = (index: number) => {
    setOpenObjections(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleFaq = (index: number) => {
    setOpenFaqs(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const openCheckout = (tierName: string, price: string) => {
    setSelectedTier({ name: tierName, price });
    setIsCheckoutOpen(true);
  };

  // Reusable Primary CTA Button
  const PrimaryCTAButton = ({ text, className = '', subtextClass = '' }: { text: string; className?: string; subtextClass?: string }) => (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      <button
        onClick={() => openCheckout('The Core Fiduciary Onboarding System™', '$49.00')}
        className="w-full sm:w-auto bg-[#4A5343] hover:bg-[#3b4235] text-[#F5F2EB] font-sans font-medium text-base sm:text-lg py-4 px-8 sm:px-10 rounded-[6px] border border-[#4A5343] transition-all duration-200 shadow-sm cursor-pointer hover:shadow-md active:scale-[0.99] flex items-center justify-center gap-3 group"
        id="buy-now"
      >
        <span>{text}</span>
        <ArrowRight className="w-5 h-5 text-[#F5F2EB] group-hover:translate-x-1 transition-transform" />
      </button>
      <p className={`mt-2 text-xs text-[#1E2022]/70 font-sans tracking-tight ${subtextClass}`}>
        One-time payment. Lifetime access. 7-day money-back guarantee.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1E2022] font-sans antialiased selection:bg-[#4A5343] selection:text-[#F5F2EB] pb-24 md:pb-0">
      
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#F5F2EB]/95 backdrop-blur-md border-b border-[#1E2022]/10 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif font-semibold text-2xl sm:text-3xl tracking-widest text-[#1E2022]">
              F.O.S.
            </span>
            <span className="hidden sm:inline-block h-4 w-[1px] bg-[#1E2022]/20"></span>
            <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-[#1E2022]/60 font-sans">
              The Fiduciary Onboarding System™
            </span>
          </div>
          <div>
            <a
              href="#pricing"
              className="bg-[#1E2022] hover:bg-[#1E2022]/80 text-[#F5F2EB] text-xs sm:text-sm font-medium px-4 py-2 sm:px-5 sm:py-2.5 rounded-[6px] transition-colors inline-block"
            >
              Get Access — $49
            </a>
          </div>
        </div>
      </header>

      <main className="space-y-16 sm:space-y-24 md:space-y-32">
        
        {/* HERO SECTION */}
        <section className="pt-10 sm:pt-16 md:pt-20 px-4 sm:px-6 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          
          {/* Eyebrow / Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1E2022]/5 border border-[#1E2022]/15 text-[#1E2022] text-xs sm:text-sm font-sans tracking-widest uppercase font-medium">
            <Shield className="w-3.5 h-3.5 text-[#4A5343]" />
            <span>THE FIDUCIARY ONBOARDING SYSTEM™</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif font-light text-4xl sm:text-6xl md:text-7xl text-[#1E2022] leading-[1.08] tracking-tight">
            "Stop Losing Buyers to Post-NAR Confusion."
          </h1>

          {/* Subheadline */}
          <p className="font-sans font-medium text-lg sm:text-2xl text-[#1E2022]/90 max-w-3xl mx-auto leading-snug">
            Secure Signed Representation Agreements on Day One — In One Sitting, With Zero Sales Tension.
          </p>

          {/* PRIMARY CTA BUTTON */}
          <div className="pt-2 pb-2">
            <PrimaryCTAButton text="Download the System Now — $49 (One-Time Payment)" />
          </div>

          {/* Supporting line */}
          <p className="font-sans italic text-sm sm:text-base text-[#1E2022]/75 max-w-2xl mx-auto leading-relaxed pt-2">
            A complete visual slide engine and psychological script playbook designed to justify your fee, handle commissions with absolute transparency, and convert skeptical leads into loyal clients — built to be implemented in one afternoon, not studied for a week.
          </p>

        </section>


        {/* SECTION: THE HARD TRUTH IN 2026 */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-10 md:p-12 rounded-xl space-y-8 shadow-sm">
            
            <div className="border-b border-[#1E2022]/10 pb-6">
              <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold block mb-1">
                INDUSTRY ANALYSIS & COMPLIANCE REALITY
              </span>
              <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#1E2022]">
                The Hard Truth in 2026
              </h2>
            </div>

            <div className="space-y-4 font-sans text-base sm:text-lg text-[#1E2022]/85 leading-relaxed">
              <p>
                The real estate industry is undergoing its largest contraction since the 2008 financial crisis. Leadership projects that active agent ranks will shrink to 1.2 million by the end of the year.
              </p>
              <p>
                The primary cause isn't just a slower market — it's <strong className="font-semibold text-[#1E2022]">contractual friction</strong>.
              </p>
              <p>
                Under post-NAR settlement rules, you are legally prohibited from showing a single property to an unrepresented buyer without first securing a signed, exclusive buyer broker agreement.
              </p>
            </div>

            {/* Horizontal Flow Diagram (Reflows vertically on mobile) */}
            <div className="py-4">
              <p className="text-xs uppercase tracking-wider text-[#1E2022]/60 font-semibold mb-4 text-center sm:text-left">
                The Dangerous Revenue Gap (Traditional Flow)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-2 items-center">
                
                {/* Box 1 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022] p-4 rounded-lg text-center flex flex-col justify-center min-h-[100px]">
                  <span className="font-sans font-medium text-sm text-[#1E2022]">
                    Traditional Handshake — No Upfront Value Presentation
                  </span>
                </div>

                {/* Arrow 1 */}
                <div className="flex flex-col items-center justify-center text-center my-1 md:my-0">
                  <span className="text-xs text-[#4A5343] font-mono font-medium mb-1">
                    (NAR Rule Triggered)
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#4A5343] hidden md:block" />
                  <ArrowDown className="w-5 h-5 text-[#4A5343] md:hidden" />
                </div>

                {/* Box 2 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022] p-4 rounded-lg text-center flex flex-col justify-center min-h-[100px]">
                  <span className="font-sans font-medium text-sm text-[#1E2022]">
                    Showing Driveway — Abrupt Contract Request
                  </span>
                </div>

                {/* Arrow 2 */}
                <div className="flex flex-col items-center justify-center text-center my-1 md:my-0 md:col-span-3 lg:col-span-1 hidden">
                  {/* Spacer for desktop layout if needed */}
                </div>

              </div>

              {/* Mobile second row connection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-2 items-center mt-4">
                
                <div className="hidden md:flex flex-col items-center justify-center text-center md:col-span-1">
                  <span className="text-xs text-[#4A5343] font-mono font-medium mb-1">
                    (Client Reactance)
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#4A5343]" />
                </div>

                <div className="md:hidden flex flex-col items-center justify-center text-center my-1">
                  <span className="text-xs text-[#4A5343] font-mono font-medium mb-1">
                    (Client Reactance)
                  </span>
                  <ArrowDown className="w-5 h-5 text-[#4A5343]" />
                </div>

                {/* Box 3 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022] p-4 rounded-lg text-center flex flex-col justify-center min-h-[100px] md:col-span-2 border-l-4 border-l-[#1E2022]">
                  <span className="font-sans font-medium text-sm text-[#1E2022]">
                    Lost Commission — Buyer Flees to Discount Flat-Fee Broker
                  </span>
                </div>

              </div>
            </div>

            {/* Stat Block Pull-Quote */}
            <div className="bg-[#F5F2EB] border-l-4 border-[#4A5343] p-6 rounded-r-lg my-6">
              <p className="font-serif italic font-normal text-xl sm:text-2xl text-[#1E2022] leading-relaxed">
                "At a median gross commission rate of 2.82%, a single unrepresented lead who walks away costs your business $14,100 on a $500,000 transaction."
              </p>
            </div>

            {/* Closing Line */}
            <p className="font-sans font-bold text-lg sm:text-xl text-[#1E2022] text-center pt-2">
              You do not have a lead generation problem. You have an onboarding and fee-justification problem.
            </p>

          </div>
        </section>


        {/* SECTION: THE AGITATION */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              THE SCRIPT & TEMPLATE TRAP
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022] leading-tight">
              Why Saturated 'Canva Bundles' and Generic ChatGPT Prompts Are Failing You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Card 1 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl space-y-4 hover:border-[#1E2022]/40 transition-colors shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F5F2EB] border border-[#1E2022]/10 flex items-center justify-center text-[#1E2022]">
                  <FileText className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  Beautiful, Empty Designs
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#1E2022]/80 leading-relaxed">
                  You buy a highly rated real estate template on Etsy, only to discover it is filled with "lorem ipsum" placeholder text. You are left spending three hours writing the actual copy yourself.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl space-y-4 hover:border-[#1E2022]/40 transition-colors shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F5F2EB] border border-[#1E2022]/10 flex items-center justify-center text-[#4A5343]">
                  <Bot className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  Robotic AI Outputs
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#1E2022]/80 leading-relaxed">
                  You ask a default AI model to write your scripts, and it generates generic, "uncanny valley" text filled with robotic filler words that your database immediately flags as automated spam.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl space-y-4 hover:border-[#1E2022]/40 transition-colors shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#F5F2EB] border border-[#1E2022]/10 flex items-center justify-center text-[#1E2022]">
                  <Lock className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  Brokerage CRM Lock-In
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#1E2022]/80 leading-relaxed">
                  You rely on the CRM system provided by your franchise brokerage. If you ever decide to leave, change firms, or go independent, your broker locks you out — instantly vaporizing your client notes, transactional history, and nurtured leads.
                </p>
              </div>
            </div>

          </div>

        </section>


        {/* SECTION: THE SOLUTION */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              THE FIDUCIARY SOLUTION
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Introduce The Fiduciary Onboarding System™
            </h2>
            <p className="font-sans italic text-lg text-[#1E2022]/80">
              A complete operational framework, built to be live in your next consultation — not your tenth.
            </p>
          </div>

          <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-10 rounded-xl space-y-8 shadow-sm">
            <div className="space-y-4 font-sans text-base sm:text-lg text-[#1E2022]/85 leading-relaxed max-w-3xl">
              <p>
                This system bridges the gap between clean visual layouts and professional B2B copywriting. A 15-slide (plus one dual-agency slide) visual consultation deck, a psychological objection script playbook, and an independent database tracker — no filler, no fluff, no chapters to "get through" before you can use it.
              </p>
              <p>
                We deliberately kept this lean. Every page does one job: get you to a signed agreement, calmly, with your fee fully intact. If you want the theory behind a technique, it's there in one paragraph. If you want the exact words to say, they're in the companion Script Sheet, formatted to keep open on a second screen — not memorized from an ebook.
              </p>
            </div>

            {/* Vertical Flow Diagram: The Advisor-First Pipeline */}
            <div className="pt-6 border-t border-[#1E2022]/10 space-y-6">
              <div className="text-center sm:text-left">
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  The Advisor-First Pipeline
                </h3>
                <p className="text-xs text-[#1E2022]/60 font-sans uppercase tracking-wider mt-1">
                  5-Step Sequential Workflow Architecture
                </p>
              </div>

              <div className="max-w-2xl mx-auto space-y-3">
                
                {/* Step 1 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022]/30 p-4 rounded-lg flex items-center justify-between shadow-2xs">
                  <span className="font-sans font-medium text-sm sm:text-base text-[#1E2022]">
                    1. Sovereign Database Ingest — Google Sheets/Notion (100% Owned by You)
                  </span>
                  <span className="text-xs font-mono bg-[#1E2022] text-[#F5F2EB] px-2 py-0.5 rounded ml-2 shrink-0">Step 1</span>
                </div>

                <div className="flex justify-center my-1">
                  <ArrowDown className="w-5 h-5 text-[#4A5343]" />
                </div>

                {/* Step 2 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022]/30 p-4 rounded-lg flex items-center justify-between shadow-2xs">
                  <span className="font-sans font-medium text-sm sm:text-base text-[#1E2022]">
                    2. P.R.I.M.E. Pre-Framing — Outbound Wishlist Homework Sent
                  </span>
                  <span className="text-xs font-mono bg-[#1E2022] text-[#F5F2EB] px-2 py-0.5 rounded ml-2 shrink-0">Step 2</span>
                </div>

                <div className="flex justify-center my-1">
                  <ArrowDown className="w-5 h-5 text-[#4A5343]" />
                </div>

                {/* Step 3 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022]/30 p-4 rounded-lg flex items-center justify-between shadow-2xs">
                  <span className="font-sans font-medium text-sm sm:text-base text-[#1E2022]">
                    3. V.E.C.A. Consultation — 15-Slide Visual Presentation Guided
                  </span>
                  <span className="text-xs font-mono bg-[#1E2022] text-[#F5F2EB] px-2 py-0.5 rounded ml-2 shrink-0">Step 3</span>
                </div>

                <div className="flex justify-center my-1">
                  <ArrowDown className="w-5 h-5 text-[#4A5343]" />
                </div>

                {/* Step 4 */}
                <div className="bg-[#F5F2EB] border border-[#1E2022]/30 p-4 rounded-lg flex items-center justify-between shadow-2xs">
                  <span className="font-sans font-medium text-sm sm:text-base text-[#1E2022]">
                    4. C.A.L.M. Objection Loop — Psychology-Driven Fee Justification
                  </span>
                  <span className="text-xs font-mono bg-[#1E2022] text-[#F5F2EB] px-2 py-0.5 rounded ml-2 shrink-0">Step 4</span>
                </div>

                <div className="flex justify-center my-1">
                  <ArrowDown className="w-5 h-5 text-[#4A5343]" />
                </div>

                {/* Step 5 */}
                <div className="bg-[#4A5343] text-[#F5F2EB] border border-[#4A5343] p-4 rounded-lg flex items-center justify-between shadow-sm">
                  <span className="font-sans font-medium text-sm sm:text-base">
                    5. Signed Day-One Contract — Commissions and Compliance Fully Secured
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-[#F5F2EB] shrink-0 ml-2" />
                </div>

              </div>
            </div>

            {/* REPEAT PRIMARY CTA BUTTON */}
            <div className="pt-6 border-t border-[#1E2022]/10">
              <PrimaryCTAButton text="Download the System Now — $49 (One-Time Payment)" />
            </div>

          </div>

        </section>


        {/* SECTION: DUAL-LAYER METRICS (ROI Math) */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
          
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              MATHEMATICAL FEE JUSTIFICATION
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Speaking the Language of ROI
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#1E2022]/80 leading-relaxed">
              Solo real estate agents are independent business owners. To survive in a competitive landscape, you must stop treating your commission discussions as an administrative cost and begin explaining them through Return on Investment (ROI) and wealth protection. We give you the exact mathematical frameworks — and now a live spreadsheet calculator so you're never doing this math on a whiteboard mid-meeting.
            </p>
          </div>

          {/* 3 Formula Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Formula Card 1 */}
            <div className="bg-[#F5F2EB] border border-[#1E2022] p-6 rounded-xl flex flex-col justify-between text-center space-y-4">
              <div>
                <span className="text-xs uppercase font-sans tracking-wider text-[#1E2022]/60 font-semibold block mb-2">
                  FORMULA I
                </span>
                <h3 className="font-serif font-semibold text-xl text-[#1E2022] mb-3">
                  The Representative Fee Calculation
                </h3>
              </div>
              <div className="bg-white border border-[#1E2022]/20 py-4 px-3 rounded-lg my-2">
                <span className="font-serif font-light text-3xl sm:text-4xl text-[#1E2022] tracking-wide">
                  C = P × R
                </span>
              </div>
              <p className="font-sans text-xs text-[#1E2022]/80 italic">
                Example: On a $500,000 purchase at a negotiated rate of 2.5%, the fee is $12,500.
              </p>
            </div>

            {/* Formula Card 2 */}
            <div className="bg-[#F5F2EB] border border-[#1E2022] p-6 rounded-xl flex flex-col justify-between text-center space-y-4">
              <div>
                <span className="text-xs uppercase font-sans tracking-wider text-[#1E2022]/60 font-semibold block mb-2">
                  FORMULA II
                </span>
                <h3 className="font-serif font-semibold text-xl text-[#1E2022] mb-3">
                  The Net Financial Benefit
                </h3>
              </div>
              <div className="bg-white border border-[#1E2022]/20 py-4 px-3 rounded-lg my-2">
                <span className="font-serif font-light text-2xl sm:text-3xl text-[#1E2022] tracking-tight">
                  B<span className="text-xs font-sans">(net)</span> = V<span className="text-xs font-sans">(secured)</span> − F<span className="text-xs font-sans">(rep)</span>
                </span>
              </div>
              <p className="font-sans text-xs text-[#1E2022]/80 italic">
                Calculates total client savings after deducting your representative fee.
              </p>
            </div>

            {/* Formula Card 3 */}
            <div className="bg-[#F5F2EB] border border-[#1E2022] p-6 rounded-xl flex flex-col justify-between text-center space-y-4">
              <div>
                <span className="text-xs uppercase font-sans tracking-wider text-[#1E2022]/60 font-semibold block mb-2">
                  FORMULA III
                </span>
                <h3 className="font-serif font-semibold text-xl text-[#1E2022] mb-3">
                  The Fiduciary ROI Formula
                </h3>
              </div>
              <div className="bg-white border border-[#1E2022]/20 py-4 px-3 rounded-lg my-2">
                <span className="font-serif font-light text-lg sm:text-xl text-[#1E2022]">
                  ROI<span className="text-xs font-sans">(rep)</span> = [ B<span className="text-xs font-sans">(net)</span> / F<span className="text-xs font-sans">(rep)</span> ] × 100
                </span>
              </div>
              <p className="font-sans text-xs text-[#1E2022]/80 italic">
                Quantifies exact return yield generated for the buyer during negotiations.
              </p>
            </div>

          </div>

          {/* Highlighted Results Strip */}
          <div className="bg-[#4A5343] text-[#F5F2EB] p-6 sm:p-8 rounded-xl shadow-md space-y-2 text-center">
            <span className="text-xs uppercase font-mono tracking-widest text-[#F5F2EB]/70 block">
              LIVE CASE STUDY VALUE MATRICES
            </span>
            <p className="font-sans font-medium text-base sm:text-xl leading-relaxed">
              <strong className="text-white">The ROI Reality:</strong> Secure a $15,000 price drop, a $4,000 repair credit, and a $6,500 seller concession on a $12,500 fee, and:
            </p>
            <div className="pt-2 font-serif font-bold text-2xl sm:text-3xl text-white tracking-wide">
              $13,000 in Net Savings | 104% Net Yield
            </div>
          </div>

          {/* Interactive Live ROI Calculator Widget */}
          <div className="bg-white border border-[#1E2022]/20 p-6 sm:p-8 rounded-xl space-y-6">
            <div className="border-b border-[#1E2022]/10 pb-4 flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-xs font-mono text-[#4A5343] font-bold uppercase tracking-wider block">
                  INTERACTIVE PREVIEW
                </span>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  Test The Fiduciary ROI Calculator Live
                </h3>
              </div>
              <span className="text-xs bg-[#F5F2EB] text-[#1E2022] px-3 py-1 rounded-full border border-[#1E2022]/20">
                Included in Google Sheets Package
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1E2022]/70 uppercase tracking-wider mb-1">
                    Home Purchase Price ($)
                  </label>
                  <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value) || 0)}
                    className="w-full bg-[#F5F2EB] border border-[#1E2022]/30 px-3 py-2 rounded text-sm font-sans focus:outline-none focus:border-[#4A5343]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1E2022]/70 uppercase tracking-wider mb-1">
                      Rep Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={negotiatedRate}
                      onChange={(e) => setNegotiatedRate(Number(e.target.value) || 0)}
                      className="w-full bg-[#F5F2EB] border border-[#1E2022]/30 px-3 py-2 rounded text-sm font-sans focus:outline-none focus:border-[#4A5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1E2022]/70 uppercase tracking-wider mb-1">
                      Secured Price Drop ($)
                    </label>
                    <input
                      type="number"
                      value={priceDrop}
                      onChange={(e) => setPriceDrop(Number(e.target.value) || 0)}
                      className="w-full bg-[#F5F2EB] border border-[#1E2022]/30 px-3 py-2 rounded text-sm font-sans focus:outline-none focus:border-[#4A5343]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#1E2022]/70 uppercase tracking-wider mb-1">
                      Repair Credit ($)
                    </label>
                    <input
                      type="number"
                      value={repairCredit}
                      onChange={(e) => setRepairCredit(Number(e.target.value) || 0)}
                      className="w-full bg-[#F5F2EB] border border-[#1E2022]/30 px-3 py-2 rounded text-sm font-sans focus:outline-none focus:border-[#4A5343]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1E2022]/70 uppercase tracking-wider mb-1">
                      Seller Concession ($)
                    </label>
                    <input
                      type="number"
                      value={sellerConcession}
                      onChange={(e) => setSellerConcession(Number(e.target.value) || 0)}
                      className="w-full bg-[#F5F2EB] border border-[#1E2022]/30 px-3 py-2 rounded text-sm font-sans focus:outline-none focus:border-[#4A5343]"
                    />
                  </div>
                </div>
              </div>

              {/* Output Display */}
              <div className="bg-[#F5F2EB] border border-[#1E2022] p-6 rounded-xl space-y-4">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#1E2022]/60">
                  Calculated Output Results
                </div>

                <div className="flex justify-between items-center text-sm border-b border-[#1E2022]/10 pb-2">
                  <span className="text-[#1E2022]/80">Agent Fee (C):</span>
                  <span className="font-mono font-semibold">${representativeFee.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-sm border-b border-[#1E2022]/10 pb-2">
                  <span className="text-[#1E2022]/80">Total Concessions (V):</span>
                  <span className="font-mono font-semibold text-[#4A5343]">${totalValueSecured.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-sm border-b border-[#1E2022]/10 pb-2">
                  <span className="text-[#1E2022]/80">Net Client Benefit (B<sub>net</sub>):</span>
                  <span className={`font-mono font-bold ${netSavings >= 0 ? 'text-[#4A5343]' : 'text-red-700'}`}>
                    ${netSavings.toLocaleString()}
                  </span>
                </div>

                <div className="pt-2 text-center">
                  <span className="text-xs uppercase tracking-wider text-[#1E2022]/70 block mb-1">
                    Fiduciary ROI Yield
                  </span>
                  <span className="font-serif font-bold text-4xl text-[#1E2022]">
                    {roiYield.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="font-sans font-bold text-base sm:text-lg text-[#1E2022] text-center pt-2">
            Type your numbers into the included ROI Calculator during your consultation and show the client their return live — no memorized formulas required.
          </p>

        </section>


        {/* SECTION: CORE SYSTEM FEATURES */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              COMPLETE DELIVERABLES PACKAGE
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Core System Features
            </h2>
          </div>

          {/* 2-Column Icon-List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#1E2022] shrink-0">
                <Layers className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  The 15-Slide V.E.C.A. Presentation Deck (Canva)
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  Fully pre-written, minimalist editorial layouts — local market snapshots, transaction timelines, contract safeguards, and fee justifications. Now includes a Dual Agency Disclosure slide, closing the one gap early reviewers flagged.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#4A5343] shrink-0">
                <MessageSquare className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  The C.A.L.M. Objection Script Playbook (PDF + Audio)
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  Conversational, psychology-driven answers for commission splits, discount brokers, and direct listing-agent viewings.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#1E2022] shrink-0">
                <Database className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  The Sovereign CRM & Lead Intake Template (Google Sheets + Notion)
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  A portable, broker-independent database. Own your list, track warm status, pre-approval limits, and follow-up milestones — independent of company CRMs.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#4A5343] shrink-0">
                <Calculator className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  The Live ROI Calculator (Google Sheets) <span className="text-xs bg-[#4A5343] text-white px-2 py-0.5 rounded ml-1 font-sans font-medium">NEW</span>
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  Type in price, rate, and secured concessions — get your ROI% instantly, live, in front of the client.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#1E2022] shrink-0">
                <PenTool className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  DocuSign / Dotloop Quick-Setup Guide <span className="text-xs bg-[#4A5343] text-white px-2 py-0.5 rounded ml-1 font-sans font-medium">NEW</span>
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  Get your Property-Showing Agreement mobile-signature-ready in under 10 minutes, so a hesitant buyer can sign on the spot.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="bg-white border border-[#1E2022]/15 p-6 sm:p-8 rounded-xl flex gap-4 items-start shadow-sm">
              <div className="p-3 bg-[#F5F2EB] border border-[#1E2022]/15 rounded-lg text-[#4A5343] shrink-0">
                <PlayCircle className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-semibold text-xl text-[#1E2022]">
                  Step-by-Step Loom Video Tutorials
                </h3>
                <p className="font-sans text-sm text-[#1E2022]/80 leading-relaxed">
                  Over-the-shoulder walkthroughs for setting up, customizing, and presenting your deck.
                </p>
              </div>
            </div>

          </div>

          {/* REPEAT PRIMARY CTA BUTTON */}
          <div className="pt-4">
            <PrimaryCTAButton text="Download the System Now — $49 (One-Time Payment)" />
          </div>

        </section>


        {/* SECTION: SOCIAL PROOF */}
        <section className="px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              FIELD TESTED VERIFICATION
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              What Real Agents Are Achieving
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Testimonial 1 */}
            <div className="bg-white border border-[#1E2022]/20 p-8 rounded-xl space-y-6 shadow-sm relative">
              <div className="text-[#4A5343] opacity-30 text-6xl font-serif absolute top-4 right-6 pointer-events-none">
                “
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-sans uppercase font-bold tracking-wider text-[#4A5343]">
                  60-DAY PERFORMANCE TRANSFORMATION
                </div>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  "From 18% to 94% Signed Agreements in 60 Days."
                </h3>
              </div>

              <blockquote className="font-sans text-base text-[#1E2022]/85 leading-relaxed italic border-l-2 border-[#4A5343] pl-4">
                "Before finding this system, I was terrified of bringing up commissions with my buyers. Once I implemented the V.E.C.A. presentation system, my initial consultation signed agreement rate jumped to 94%. Buyers actually thanked me for the education."
              </blockquote>

              <div className="pt-2 text-sm font-sans font-medium text-[#1E2022]">
                — Marcus T., Solo Realtor, Cincinnati, OH
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white border border-[#1E2022]/20 p-8 rounded-xl space-y-6 shadow-sm relative">
              <div className="text-[#4A5343] opacity-30 text-6xl font-serif absolute top-4 right-6 pointer-events-none">
                “
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-sans uppercase font-bold tracking-wider text-[#4A5343]">
                  TRANSACTION NEGOTIATION CASE
                </div>
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  "Secured $34,800 in Commission on a Single Negotiation."
                </h3>
              </div>

              <blockquote className="font-sans text-base text-[#1E2022]/85 leading-relaxed italic border-l-2 border-[#4A5343] pl-4">
                "I used the Fiduciary ROI formulas to pitch an analytical corporate client. He signed on the spot, we closed an off-market $1.2M property, and I negotiated the seller to cover my entire fee at closing."
              </blockquote>

              <div className="pt-2 text-sm font-sans font-medium text-[#1E2022]">
                — Sarah L., Boutique Broker, Austin, TX
              </div>
            </div>

          </div>

        </section>


        {/* SECTION: PRICING */}
        <section id="pricing" className="px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              TRANSPARENT SYSTEM INVESTMENT
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Outcome-Based Pricing & Value Packaging
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#1E2022]/80">
              No recurring monthly software subscriptions, no locked features, no hidden upsells.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            
            {/* Card 1: Simplified Starter */}
            <div className="bg-white border border-[#1E2022]/20 p-6 sm:p-8 rounded-xl flex flex-col justify-between space-y-6 shadow-2xs">
              <div className="space-y-4">
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  The Simplified Starter Kit
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif font-light text-4xl text-[#1E2022]">$29.00</span>
                  <span className="text-xs text-[#1E2022]/60 font-sans">one-time</span>
                </div>
                <p className="text-xs text-[#1E2022]/70 font-sans border-b border-[#1E2022]/10 pb-4">
                  For agents needing quick access to raw template files.
                </p>
                <ul className="space-y-3 text-sm text-[#1E2022]/80 font-sans">
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Basic buyer consultation deck</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Standard objection scripts PDF</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openCheckout('The Simplified Starter Kit', '$29.00')}
                className="w-full bg-[#1E2022]/5 hover:bg-[#1E2022]/10 text-[#1E2022] border border-[#1E2022]/30 py-3 rounded-[6px] text-sm font-sans font-medium transition-colors cursor-pointer"
              >
                Select Starter — $29
              </button>
            </div>

            {/* Card 2: CORE SYSTEM (EMPHASIZED) */}
            <div className="bg-white border-2 border-[#4A5343] p-6 sm:p-8 rounded-xl flex flex-col justify-between space-y-6 shadow-lg relative md:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4A5343] text-[#F5F2EB] text-xs font-sans tracking-widest uppercase font-semibold px-4 py-1 rounded-full shadow-xs">
                MOST POPULAR
              </div>

              <div className="space-y-4 pt-2">
                <h3 className="font-serif font-semibold text-3xl text-[#1E2022]">
                  The Core Fiduciary Onboarding System™
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif font-light text-5xl text-[#1E2022]">$49.00</span>
                  <span className="text-xs text-[#1E2022]/60 font-sans">one-time</span>
                </div>
                <p className="text-xs text-[#1E2022]/70 font-sans border-b border-[#1E2022]/10 pb-4">
                  The complete end-to-end framework built for instant implementation.
                </p>
                <ul className="space-y-3 text-sm text-[#1E2022]/90 font-sans">
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>15-slide (+1 Dual Agency) Canva presentation deck</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>C.A.L.M. script handbook (PDF + Audio)</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Sovereign CRM intake templates (Google Sheets + Notion)</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Live ROI Spreadsheet Calculator</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>DocuSign / Dotloop quick-setup guide</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Loom video step-by-step walkthroughs</span>
                  </li>
                </ul>
              </div>

              <div>
                <button
                  onClick={() => openCheckout('The Core Fiduciary Onboarding System™', '$49.00')}
                  className="w-full bg-[#4A5343] hover:bg-[#3b4235] text-[#F5F2EB] py-4 rounded-[6px] text-base font-sans font-medium transition-colors shadow-sm cursor-pointer"
                >
                  Get Instant Access — $49
                </button>
                <p className="text-[11px] text-[#1E2022]/60 text-center mt-2 font-sans">
                  Lifetime access • 7-day refund policy
                </p>
              </div>
            </div>

            {/* Card 3: Complete Vault */}
            <div className="bg-white border border-[#1E2022]/20 p-6 sm:p-8 rounded-xl flex flex-col justify-between space-y-6 shadow-2xs">
              <div className="space-y-4">
                <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                  The Complete Elevated Agent Vault
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif font-light text-4xl text-[#1E2022]">$149.00</span>
                  <span className="text-xs text-[#1E2022]/60 font-sans">one-time</span>
                </div>
                <p className="text-xs text-[#1E2022]/70 font-sans border-b border-[#1E2022]/10 pb-4">
                  Full agency marketing suite & operational expansion pack.
                </p>
                <ul className="space-y-3 text-sm text-[#1E2022]/80 font-sans">
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Entire Core Fiduciary Onboarding System</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Seasonal marketing flyer suite</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Pre-listing staging & consultation kits</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <Check className="w-4 h-4 text-[#4A5343] shrink-0 mt-0.5" />
                    <span>Contract coordination sequences</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openCheckout('The Complete Elevated Agent Vault', '$149.00')}
                className="w-full bg-[#1E2022]/5 hover:bg-[#1E2022]/10 text-[#1E2022] border border-[#1E2022]/30 py-3 rounded-[6px] text-sm font-sans font-medium transition-colors cursor-pointer"
              >
                Select Vault — $149
              </button>
            </div>

          </div>

        </section>


        {/* SECTION: OBJECTION HANDLING */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto space-y-8">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              DIRECT REASONING
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Resolving Common Agent Objections
            </h2>
          </div>

          <div className="space-y-4">
            
            {/* Q1 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleObjection(0)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "Can't I just ask Claude or ChatGPT to write my newsletters and buyer presentations for free?"
                </span>
                {openObjections[0] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openObjections[0] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "You can, but raw prompts generate robotic, generic content filled with repetitive phrases that buyers easily ignore. This system includes structured thinking methodologies, specific real estate variables, and built-in compliance gates that free AI tools cannot replicate."
                </div>
              )}
            </div>

            {/* Q2 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleObjection(1)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "I'm not tech-savvy. Will I struggle to set this up?"
                </span>
                {openObjections[1] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openObjections[1] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "Not at all. Everything is built in Canva and Google Sheets — drag-and-drop, zero coding. Video tutorials show you exactly how to customize and launch in under 15 minutes."
                </div>
              )}
            </div>

            {/* Q3 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleObjection(2)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "Is this going to be a huge time investment to even read through?"
                </span>
                {openObjections[2] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openObjections[2] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "No — the core manuscript is a lean, ~20-page implementation guide, not a textbook. You can read the whole thing in one sitting and be ready for your next consultation."
                </div>
              )}
            </div>

            {/* Q4 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleObjection(3)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "Does this comply with fair housing laws?"
                </span>
                {openObjections[3] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openObjections[3] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "Yes. All presentation copy and scripts are designed to comply with the Fair Housing Act and current state regulatory guidelines."
                </div>
              )}
            </div>

          </div>

        </section>


        {/* SECTION: FAQ */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto space-y-8">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              KNOWLEDGE BASE
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            
            {/* FAQ 1 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleFaq(0)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "What exactly is a buyer broker representation agreement?"
                </span>
                {openFaqs[0] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openFaqs[0] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "A legally binding contract establishing a fiduciary relationship between a home buyer and their agent, explicitly defining services, duties, and compensation."
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleFaq(1)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "Are written buyer agreements now mandatory?"
                </span>
                {openFaqs[1] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openFaqs[1] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "Yes. Following the NAR antitrust settlement, licensed agents must have a signed agreement before touring any property, in-person or virtually."
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleFaq(2)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "What if the seller refuses to pay my representative fee?"
                </span>
                {openFaqs[2] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openFaqs[2] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "The system includes exact contract clauses and scripts to request the seller cover your fee as a closing concession, resulting in zero out-of-pocket cost to your client."
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="bg-white border border-[#1E2022]/15 rounded-xl overflow-hidden shadow-2xs">
              <button
                onClick={() => toggleFaq(3)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
              >
                <span className="font-serif font-semibold text-xl text-[#1E2022]">
                  "How long does it take to actually implement this?"
                </span>
                {openFaqs[3] ? <ChevronUp className="w-5 h-5 text-[#4A5343] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#1E2022]/60 shrink-0" />}
              </button>
              {openFaqs[3] && (
                <div className="px-5 pb-6 sm:px-6 font-sans text-sm sm:text-base text-[#1E2022]/85 border-t border-[#1E2022]/10 pt-4 leading-relaxed bg-[#F5F2EB]/50">
                  "Most agents customize the deck and load the CRM template in under an hour, using the included video walkthroughs."
                </div>
              )}
            </div>

          </div>

        </section>


        {/* SECTION: GUARANTEE */}
        <section className="px-4 sm:px-6 max-w-3xl mx-auto">
          <div className="bg-white border border-[#1E2022]/20 p-8 sm:p-12 rounded-xl text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#F5F2EB] border border-[#1E2022]/15 flex items-center justify-center text-[#4A5343] mx-auto">
              <Shield className="w-8 h-8 stroke-[1.5]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
                FIDUCIARY RISK REMOVAL
              </span>
              <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#1E2022]">
                Our 7-Day Risk-Free Compliance Guarantee
              </h2>
            </div>

            <p className="font-sans text-base sm:text-lg text-[#1E2022]/85 leading-relaxed max-w-xl mx-auto">
              If you download the system, watch the tutorials, and do not feel it completely removes the awkwardness of commission discussions with your buyers, simply email our support team within 7 days for a prompt, courteous refund — no questions asked.
            </p>
          </div>
        </section>


        {/* FINAL SECTION: CLOSING CTA */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto text-center space-y-8 pb-12">
          
          <div className="space-y-3">
            <span className="text-xs font-sans tracking-widest uppercase text-[#4A5343] font-semibold">
              SECURE ENTRANCE PORTAL
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-[#1E2022]">
              Choose Your Secure Entrance Channel
            </h2>
          </div>

          <div className="bg-white border border-[#1E2022]/20 p-8 sm:p-12 rounded-xl shadow-md space-y-8">
            <div className="space-y-3">
              <h3 className="font-serif font-semibold text-3xl text-[#1E2022]">
                The Core Fiduciary Onboarding System™
              </h3>
              <p className="font-sans text-base text-[#1E2022]/80 max-w-xl mx-auto">
                Instant lifetime access to the 15-slide deck, C.A.L.M. scripts, Sovereign CRM, ROI Calculator, and Loom setup videos.
              </p>
            </div>

            <div className="py-2">
              <PrimaryCTAButton 
                text="Get Instant Access to the Core Fiduciary Onboarding System — $49" 
                className="max-w-xl mx-auto"
              />
            </div>

            <div className="pt-4 border-t border-[#1E2022]/10 flex flex-wrap justify-center items-center gap-6 text-xs text-[#1E2022]/70 font-sans">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#4A5343]" /> Instant Digital Download
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#4A5343]" /> 256-Bit SSL Encrypted Checkout
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#4A5343]" /> 7-Day Money Back Guarantee
              </span>
            </div>
          </div>

        </section>

      </main>


      {/* FOOTER */}
      <footer className="border-t border-[#1E2022]/10 bg-[#F5F2EB] py-8 px-4 sm:px-6 text-center space-y-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="font-serif font-semibold text-2xl tracking-widest text-[#1E2022]">
            F.O.S.
          </div>
          <p className="text-xs text-[#1E2022]/60 font-sans max-w-md mx-auto leading-relaxed">
            This is for informational purposes only. For legal or medical advice, consult a licensed professional.
          </p>
          <p className="text-[11px] text-[#1E2022]/40 font-sans">
            © {new Date().getFullYear()} The Fiduciary Onboarding System™. All rights reserved.
          </p>
        </div>
      </footer>


      {/* STICKY MOBILE CTA FOOTER BAR */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[#F5F2EB]/95 backdrop-blur-md border-t border-[#1E2022]/20 p-3 shadow-lg transition-transform duration-300 md:hidden ${
          showStickyBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div>
            <span className="block font-serif font-bold text-sm text-[#1E2022]">
              F.O.S. Core System
            </span>
            <span className="block text-[11px] text-[#1E2022]/70 font-sans">
              $49 • One-Time Payment
            </span>
          </div>
          <button
            onClick={() => openCheckout('The Core Fiduciary Onboarding System™', '$49.00')}
            className="bg-[#4A5343] hover:bg-[#3b4235] text-[#F5F2EB] px-5 py-2.5 rounded-[6px] text-xs font-sans font-medium transition-colors shadow-xs shrink-0 cursor-pointer"
          >
            Get Instant Access — $49
          </button>
        </div>
      </div>


      {/* CHECKOUT MODAL / DRAWER */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-[#1E2022]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#1E2022] rounded-xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 text-[#1E2022]/60 hover:text-[#1E2022] p-1 rounded-full hover:bg-[#F5F2EB] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 border-b border-[#1E2022]/10 pb-4">
              <span className="text-xs uppercase font-mono text-[#4A5343] font-bold tracking-wider">
                CHECKOUT CONFIRMATION
              </span>
              <h3 className="font-serif font-semibold text-2xl text-[#1E2022]">
                {selectedTier.name}
              </h3>
              <div className="font-serif font-light text-3xl text-[#1E2022]">
                {selectedTier.price} <span className="text-xs font-sans text-[#1E2022]/60">one-time charge</span>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[#1E2022]/85 font-sans">
              <p className="font-medium text-[#1E2022]">Included Instant Access Deliverables:</p>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4A5343]" /> 15-Slide V.E.C.A. Consultation Canva Deck
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4A5343]" /> C.A.L.M. Psychological Script Playbook
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4A5343]" /> Sovereign CRM & Lead Intake (Sheets + Notion)
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4A5343]" /> Live Spreadsheet ROI Calculator
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  alert(`Demo Checkout: Initiating order for ${selectedTier.name} (${selectedTier.price}). In production, this connects to your payment provider.`);
                  setIsCheckoutOpen(false);
                }}
                className="w-full bg-[#4A5343] hover:bg-[#3b4235] text-[#F5F2EB] py-3.5 rounded-[6px] font-sans font-medium text-base transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" /> Complete Order & Download Now
              </button>
              <p className="text-[11px] text-[#1E2022]/60 text-center font-sans">
                Backed by our 7-Day 100% Risk-Free Compliance Guarantee.
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
