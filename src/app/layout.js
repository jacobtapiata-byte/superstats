import './globals.css'

export const metadata = {
  title: 'SuperStats — Super Rugby Fantasy Analytics',
  description: 'Player stats, fantasy scores, and analytics for Super Rugby Pacific Fantasy',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
