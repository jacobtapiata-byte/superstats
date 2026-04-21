'use client'
import Link from 'next/link'

const players = [
  {
    id: 'will-jordan',
    name: 'Will Jordan',
    team: 'Crusaders',
    position: 'Wing',
    teamColor: '#E8000D',
    rounds: 8,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen pitch-texture">
      <header className="border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-blade flex items-center justify-center">
              <span className="text-pitch font-display font-black text-sm">SS</span>
            </div>
            <span className="font-display font-black text-2xl tracking-widest uppercase text-chalk" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
              Super<span className="text-blade">Stats</span>
            </span>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="flex items-end gap-4 mb-2">
          <h1 className="font-display font-black text-6xl md:text-8xl uppercase leading-none text-chalk glow-green" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Player
          </h1>
          <h1 className="font-display font-black text-6xl md:text-8xl uppercase leading-none text-blade" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Stats
          </h1>
        </div>
        <p className="text-mist text-lg mt-3 font-medium">Super Rugby Pacific Fantasy — 2025 Season</p>
        <div className="flex items-center gap-4 mt-8">
          <div className="h-px flex-1 bg-line" />
          <span className="text-xs text-mist uppercase tracking-widest font-semibold">All Players</span>
          <div className="h-px flex-1 bg-line" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((player, i) => (
            <Link key={player.id} href={`/player/${player.id}`} className="block group">
              <div className="border border-line rounded-sm p-6 glow-border hover:border-blade transition-all duration-300 bg-turf group-hover:bg-line">
                <div className="w-10 h-1 rounded-full mb-4" style={{ backgroundColor: player.teamColor }} />
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-chalk uppercase tracking-wide group-hover:text-blade transition-colors" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                      {player.name}
                    </h2>
                    <p className="text-mist text-sm mt-1">{player.team} · {player.position}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-mist uppercase tracking-widest">Rounds</span>
                    <p className="font-display font-black text-2xl text-blade" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{player.rounds}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-xs text-mist uppercase tracking-widest">View Profile →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
