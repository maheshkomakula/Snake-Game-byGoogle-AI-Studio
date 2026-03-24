import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050005] text-[#0ff] flex flex-col items-center py-12 px-4 gap-12 font-vt relative overflow-hidden screen-tear">
      <div className="static-noise" />
      
      {/* Header */}
      <header className="text-center z-10 mt-8">
        <h1 className="text-4xl md:text-6xl font-pixel neon-text tracking-widest mb-4 glitch-text" data-text="SYS.NEON_BEATS">SYS.NEON_BEATS</h1>
        <p className="text-[#f0f] tracking-[0.3em] text-xl font-bold">AURAL_FEEDBACK_LOOP // ACTIVE</p>
      </header>

      {/* Main Content */}
      <main className="flex flex-col xl:flex-row gap-12 xl:gap-24 items-center xl:items-start justify-center w-full max-w-7xl z-10">
        
        {/* Left/Center: Snake Game */}
        <div className="flex-1 flex justify-center xl:justify-end w-full">
          <SnakeGame />
        </div>

        {/* Right/Bottom: Music Player */}
        <div className="flex-1 flex flex-col justify-center xl:justify-start w-full max-w-md gap-8">
          <div className="bg-black/80 p-6 neon-border-pink text-[#0ff] text-xl leading-relaxed font-vt shadow-[8px_8px_0px_#f0f]">
            <p className="mb-4"><strong className="text-[#f0f] font-pixel text-sm">{`>>`} DIRECTIVE_01:</strong> HARVEST DATA PACKETS. AVOID KINETIC IMPACT WITH BOUNDARIES OR SELF.</p>
            <p><strong className="text-[#f0f] font-pixel text-sm">{`>>`} DIRECTIVE_02:</strong> MODULATE FREQUENCIES. MAINTAIN AUDITORY STIMULUS TO PREVENT SYSTEM DECAY.</p>
          </div>
          <MusicPlayer />
        </div>

      </main>
      
      {/* Footer */}
      <footer className="mt-auto pt-8 text-[#f0f] text-lg tracking-widest z-10">
        [ END_OF_LINE ]
      </footer>
    </div>
  );
}
