import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-green-400">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-green-500/20">
        <div className="font-orbitron text-2xl font-bold neon-glow">EXYZ</div>
        <nav className="hidden md:flex space-x-8 font-rajdhani text-lg">
          <a href="#" className="hover:text-green-300 transition-colors">
            COLLECTION
          </a>
          <a href="#" className="hover:text-green-300 transition-colors">
            NEW COLLECTION
          </a>
          <a href="#" className="hover:text-green-300 transition-colors">
            NEW COLLECTION
          </a>
          <a href="#" className="hover:text-green-300 transition-colors">
            NEW COLLECTION
          </a>
        </nav>
        <Button className="cyber-button bg-transparent text-green-400 hover:bg-green-500/10 font-rajdhani">
          CONNECT WALLET
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 cyber-grid">
        <div className="text-center z-10 max-w-4xl mx-auto">
          <div className="absolute top-20 left-20 text-green-500/60 font-mono text-sm">
            [GAME_DATA_STATS]
            <br />
            FPS: 61.04
          </div>
          <div className="absolute top-20 right-20 text-green-500/60 font-mono text-sm">
            [BLOCKCHAIN_DATA]
            <br />
            BLOCK: 20,234,567
          </div>

          <h1 className="font-orbitron text-6xl md:text-8xl font-bold mb-8 neon-glow leading-tight">
            EXPLORE NFT COLLECTION
          </h1>

          <p className="font-rajdhani text-xl md:text-2xl mb-12 text-green-300 max-w-3xl mx-auto leading-relaxed">
            A collection of 2525 highly-fashionable NFTs on the ETH blockchain. Unique, metaverse-ready, and designed to
            benefit their holders.
          </p>

          <Button className="cyber-button bg-transparent text-green-400 hover:bg-green-500/10 font-rajdhani text-lg px-8 py-4 h-auto">
            <span className="flex items-center gap-2">
              <span>START GAME</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </Button>
        </div>

        <div className="absolute bottom-20 left-20 text-green-500/60 font-mono text-sm">
          [EVO_STATS]
          <br />
          VERS: 01.01.04
        </div>
        <div className="absolute bottom-20 right-20 text-green-500/60 font-mono text-sm">
          [ONLINE_LOG]
          <br />
          WITH CHROME: 102.0.0.5005.115
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card
                key={i}
                className="neon-border bg-slate-800/50 p-6 hover:bg-slate-800/70 transition-all duration-300"
              >
                <div className="aspect-square bg-slate-700/50 rounded-lg mb-4 flex items-center justify-center neon-border">
                  <svg className="w-16 h-16 text-green-500/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                  </svg>
                </div>
                <h3 className="font-orbitron text-lg font-semibold text-center neon-glow">NEW COLLECTION</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The League Section */}
      <section className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-orbitron text-4xl font-bold text-center mb-12 neon-glow">THE LEAGUE</h2>

          <div className="neon-border bg-slate-800/50 p-8 rounded-lg">
            <div className="space-y-4">
              {[
                { name: "REALTECH", level: 17, sol: null, icon: "🏆" },
                { name: "EXEQP", level: 15, sol: 30, icon: "⚡" },
                { name: "SSTS", level: 4, sol: 20, icon: "🔥" },
                { name: "30TH DAWN", level: 11, sol: 25, icon: "🌟" },
              ].map((player, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg neon-border hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{player.icon}</span>
                    <span className="font-rajdhani text-xl font-semibold">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-rajdhani text-lg">{player.level}</span>
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center neon-border">
                      <span className="text-xs font-bold">⚡</span>
                    </div>
                    {player.sol && <span className="font-rajdhani text-lg text-green-300">{player.sol} SOL</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-green-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-mono text-green-500/60">© 2025 EXYZ - Metaverse Ready NFT Collection</p>
        </div>
      </footer>
    </div>
  )
}
