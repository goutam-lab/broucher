import ShaderBackground from "@/components/shader-background"
import Image from "next/image"

export default function Home() {
  return (
    <ShaderBackground>
      <div className="flex flex-col min-h-screen w-full overflow-hidden">

        {/* ================= HEADER ================= */}
        <header className="w-full h-24 md:h-28 flex items-center justify-center glass-panel border-b border-white/10 z-20">
          
          {/* CENTER BIG LOGO */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#8b5cf6]/40 blur-2xl rounded-full opacity-70 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative w-20 h-20 md:w-28 md:h-28 transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/logo.png"
                alt="Hackaccino Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </header>

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 w-full flex items-center justify-center px-2 md:px-8 py-3 md:py-6">
          
          {/* ================= MOBILE VIEW ================= */}
          {/* MOBILE FULLSCREEN PDF – NO EMPTY SPACE */}
<div className="md:hidden fixed inset-0 top-[64px] bottom-[64px]">
  <iframe
    src="/brochure.pdf#toolbar=0&navpanes=0&zoom=page-width"
    className="w-full h-full"
    style={{
      border: "none",
      overflow: "hidden",
    }}
    title="Hackaccino Sponsor Brochure"
  />
</div>


          {/* ================= DESKTOP VIEW ================= */}
          <div className="hidden md:block relative w-full max-w-[90vh] aspect-[210/297] glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
            <iframe
              src="/brochure.pdf#toolbar=0&navpanes=0&view=FitH"
              className="absolute inset-0 w-full h-full"
              style={{ border: "none" }}
              title="Sponsor Brochure"
            />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.45)]" />
          </div>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="w-full h-16 px-4 md:px-8 glass-panel border-t border-white/10 flex items-center justify-center md:justify-end shrink-0 z-20">
          <a
            href="/brochure.pdf"
            download
            className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-10 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:shadow-[0_0_40px_rgba(139,92,246,0.65)]"
          >
            Download Sponsor Brochure
          </a>
        </footer>

      </div>
    </ShaderBackground>
  )
}
