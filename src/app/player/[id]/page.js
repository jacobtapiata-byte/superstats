'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { willJordanData } from '../../../lib/willJordanData'
import { calculateFantasyPoints } from '../../../lib/scoring'

const gamesWithPoints = willJordanData.map(game => ({
  ...game,
  fantasy_points: calculateFantasyPoints(game),
}))

const COLUMNS = [
  { label: 'Season', key: 'season', better: null },
  { label: 'Rd', key: 'round', better: null },
  { label: 'Opponent', key: 'opponent', better: null },
  { label: 'Mins', key: 'minutes_played', better: 'high' },
  { label: 'Tries', key: 'tries', better: 'high' },
  { label: 'Ast', key: 'try_assists', better: 'high' },
  { label: 'Con', key: 'conversions_made', better: 'high' },
  { label: 'Con Miss', key: 'conversions_missed', better: 'low' },
  { label: 'PK', key: 'penalties_made', better: 'high' },
  { label: 'PK Miss', key: 'penalties_missed', better: 'low' },
  { label: '50-22', key: 'fifty_twenty_kicks', better: 'high' },
  { label: 'YC', key: 'yellow_cards', better: 'low' },
  { label: 'RC', key: 'red_cards', better: 'low' },
  { label: 'TO', key: 'turnovers_forced', better: 'high' },
  { label: 'Int', key: 'interceptions', better: 'high' },
  { label: 'LO Won', key: 'lineouts_won', better: 'high' },
  { label: 'LO Steal', key: 'lineout_steals', better: 'high' },
  { label: 'LO Err', key: 'lineout_errors', better: 'low' },
  { label: 'Tkl', key: 'tackles_made', better: 'high' },
  { label: 'Tkl Miss', key: 'tackles_missed', better: 'low' },
  { label: 'DB', key: 'defenders_beaten', better: 'high' },
  { label: 'Off', key: 'offloads', better: 'high' },
  { label: 'LB', key: 'line_breaks', better: 'high' },
  { label: 'LB Ast', key: 'line_break_assists', better: 'high' },
  { label: 'Mtrs', key: 'metres_gained', better: 'high' },
  { label: 'PC', key: 'penalties_conceded', better: 'low' },
  { label: 'Err', key: 'errors', better: 'low' },
]

function StatCell({ value, better }) {
  if (value === 0 || value === null || value === undefined) return <span className="text-mist">-</span>
  if (better === 'high' && value > 0) return <span className="stat-positive font-semibold">{value}</span>
  if (better === 'low' && value > 0) return <span className="stat-negative font-semibold">{value}</span>
  return <span>{value}</span>
}

function SortIcon({ column, sortKey, sortDir }) {
  if (sortKey !== column) return <span className="ml-1 opacity-20 text-xs">^</span>
  return <span className="ml-1 text-blade text-xs">{sortDir === 'asc' ? 'up' : 'dn'}</span>
}

export default function PlayerPage() {
  const [sortKey, setSortKey] = useState('round')
  const [sortDir, setSortDir] = useState('asc')

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const sorted = useMemo(() => {
    return [...gamesWithPoints].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === 'string') return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal
    })
  }, [sortKey, sortDir])

  const totalPoints = gamesWithPoints.reduce((s, g) => s + g.fantasy_points, 0)
  const avgPoints = (totalPoints / gamesWithPoints.length).toFixed(1)
  const bestGame = Math.max(...gamesWithPoints.map(g => g.fantasy_points))
  const totalTries = gamesWithPoints.reduce((s, g) => s + g.tries, 0)

  return (
    <div className="min-h-screen pitch-texture">
      <header className="border-b border-line">
        <div className="max-w-[1600px] mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-sm bg-blade flex items-center justify-center">
              <span className="text-pitch font-black text-sm">SS</span>
            </div>
            <span className="font-black text-2xl tracking-widest uppercase text-chalk group-hover:text-blade transition-colors" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
              Super<span className="text-blade">Stats</span>
            </span>
          </Link>
          <Link href="/" className="text-mist text-sm hover:text-chalk transition-colors">Back to Players</Link>
        </div>
      </header>

      <section className="max-w-[1600px] mx-auto px-6 pt-12 pb-8">
        <div className="w-16 h-1.5 rounded-full mb-6" style={{ backgroundColor: '#E8000D' }} />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-mist text-sm uppercase tracking-widest font-semibold mb-2">Crusaders - Wing - 2025 Season</p>
            <h1 className="font-black uppercase leading-none text-chalk" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
              Will <span className="text-blade glow-green">Jordan</span>
            </h1>
          </div>
          <div className="flex gap-4 flex-wrap">
            {[
              { label: 'Total Pts', value: totalPoints, color: 'text-blade glow-green' },
              { label: 'Avg Pts', value: avgPoints, color: 'text-chalk' },
              { label: 'Best Rnd', value: bestGame, color: 'text-steel' },
              { label: 'Tries', value: totalTries, color: 'text-chalk' },
              { label: 'Rounds', value: gamesWithPoints.length, color: 'text-chalk' },
            ].map(stat => (
              <div key={stat.label} className="border border-line bg-turf rounded-sm px-5 py-4 text-center min-w-[90px]">
                <p className="text-xs text-mist uppercase tracking-widest mb-1">{stat.label}</p>
                <p className={`font-black text-3xl ${stat.color}`} style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-10">
          <div className="h-px flex-1 bg-line" />
          <span className="text-xs text-mist uppercase tracking-widest font-semibold">Game Log - Click any column to sort</span>
          <div className="h-px flex-1 bg-line" />
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-6 pb-20">
        <div className="border border-line rounded-sm overflow-x-auto glow-border">
          <table className="stats-table text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="px-4 py-3 text-left text-xs uppercase tracking-wider text-mist font-semibold border-r border-line" onClick={() => handleSort('fantasy_points')}>
                  Pts <SortIcon column="fantasy_points" sortKey={sortKey} sortDir={sortDir} />
                </th>
                {COLUMNS.map(col => (
                  <th key={col.key} className="px-3 py-3 text-left text-xs uppercase tracking-wider text-mist font-semibold" onClick={() => handleSort(col.key)}>
                    {col.label} <SortIcon column={col.key} sortKey={sortKey} sortDir={sortDir} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((game) => (
                <tr key={game.id} className="border-b border-line">
                  <td className="px-4 py-3 border-r border-line">
                    <span className={`inline-block px-3 py-1 rounded-sm text-sm font-black ${
                      game.fantasy_points >= 50 ? 'bg-blade text-pitch' :
                      game.fantasy_points >= 30 ? 'text-blade border border-blade' :
                      game.fantasy_points >= 15 ? 'text-chalk border border-mist' :
                      'text-mist border border-line'
                    }`} style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                      {game.fantasy_points}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-mist">{game.season}</td>
                  <td className="px-3 py-3 font-semibold text-chalk">R{game.round}</td>
                  <td className="px-3 py-3 text-chalk font-medium whitespace-nowrap">vs {game.opponent}</td>
                  <td className="px-3 py-3">
                    <span className={game.minutes_played >= 61 ? 'stat-positive font-semibold' : 'text-chalk'}>{game.minutes_played}</span>
                  </td>
                  {COLUMNS.slice(4).map(col => (
                    <td key={col.key} className="px-3 py-3">
                      <StatCell value={game[col.key]} better={col.better} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-blade bg-turf">
                <td className="px-4 py-3">
                  <span className="inline-block px-3 py-1 rounded-sm text-sm font-black bg-blade text-pitch" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                    {totalPoints}
                  </span>
                </td>
                <td className="px-3 py-3 text-mist text-xs uppercase tracking-wider" colSpan={3}>Season Total</td>
                <td className="px-3 py-3 text-chalk font-semibold">{gamesWithPoints.reduce((s, g) => s + g.minutes_played, 0)}</td>
                {COLUMNS.slice(4).map(col => {
                  const total = gamesWithPoints.reduce((s, g) => s + (g[col.key] || 0), 0)
                  return (
                    <td key={col.key} className="px-3 py-3 font-semibold text-chalk">
                      {total > 0 ? total : <span className="text-mist">-</span>}
                    </td>
                  )
                })}
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-xs text-mist">
          <span><span className="stat-positive">Green</span> = positive contribution</span>
          <span><span className="stat-negative">Red</span> = deduction stat</span>
          <span>Points calculated from official playfantasyrugby.com scoring</span>
        </div>
      </section>
    </div>
  )
}
