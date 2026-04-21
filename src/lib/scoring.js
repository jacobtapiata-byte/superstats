export function calculateFantasyPoints(row) {
  let points = 0

  const mins = row.minutes_played || 0
  if (mins >= 61) points += 2
  else if (mins >= 1) points += 1

  points += (row.tries || 0) * 15
  points += (row.try_assists || 0) * 9
  points += (row.conversions_made || 0) * 2
  points += (row.conversions_missed || 0) * -1
  points += (row.penalties_made || 0) * 3
  points += (row.penalties_missed || 0) * -1
  points += (row.drop_goals_made || 0) * 3
  points += (row.drop_goals_missed || 0) * -1
  points += (row.fifty_twenty_kicks || 0) * 10
  points += (row.yellow_cards || 0) * -5
  points += (row.red_cards || 0) * -10
  points += (row.turnovers_forced || 0) * 4
  points += (row.interceptions || 0) * 5
  points += (row.lineouts_won || 0) * 1
  points += (row.lineout_steals || 0) * 25
  points += (row.lineout_errors || 0) * -2
  points += (row.tackles_made || 0) * 1
  points += (row.tackles_missed || 0) * -1
  points += (row.defenders_beaten || 0) * 2
  points += (row.offloads || 0) * 2
  points += (row.line_breaks || 0) * 7
  points += (row.line_break_assists || 0) * 5
  points += Math.floor((row.metres_gained || 0) / 10) * 1
  points += (row.penalties_conceded || 0) * -1
  points += (row.errors || 0) * -1
  points += (row.scrums_won || 0) * 3

  return points
}
