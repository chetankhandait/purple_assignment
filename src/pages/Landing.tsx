import { Link } from 'react-router-dom'

/** Lo-fi dummy landing page (Figma: "Landing Page — Lo-Fi (Dummy)"). Also used as the blurred backdrop of the auth screens. */
export function LandingPage({ inert = false }: { inert?: boolean }) {
  return (
    <div className="min-h-screen bg-[#fafafa] font-inter" aria-hidden={inert || undefined} inert={inert || undefined}>
      <nav className="relative flex h-[65px] items-center bg-[#f5f5f5] px-6">
        <div className="h-6 w-[110px] bg-[#bfbfbf]" />
        <div className="absolute left-[417px] top-6 flex gap-8 bg-white text-[14px] leading-[17px] text-[#737373] max-lg:hidden">
          <span>Nav 1</span><span>Nav 2</span><span>Nav 3</span><span>Nav 4</span>
        </div>
        <div className="ml-auto flex items-center gap-6">
          <Link to="/signin" className="text-[14px] leading-[17px] text-[#000100]">Sign In</Link>
          <Link to="/signin" className="rounded-[4px] bg-[#1e1e1e] px-4 py-2 text-[14px] leading-[17px] text-white">Join as a Creator</Link>
        </div>
      </nav>
      <section className="flex flex-col items-center gap-5 px-6 pt-24 pb-24 text-center">
        <p className="text-[12px] leading-[15px] tracking-[1.2px] text-[#8c8c8c]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-[48px] font-bold leading-[58px] text-[#333]">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="max-w-[560px] text-[18px] leading-[22px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="flex gap-3">
          <Link to="/signin" className="rounded-[4px] bg-[#4d4d4d] px-6 py-3 text-[14px] leading-[17px] text-white">Get Started</Link>
          <button className="rounded-[4px] border border-[#b3b3b3] px-6 py-3 text-[14px] leading-[17px] text-[#4d4d4d]">Learn More</button>
        </div>
        <div className="flex h-[460px] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-[14px] text-[#8c8c8c]">
          IMAGE PLACEHOLDER
        </div>
      </section>
    </div>
  )
}
