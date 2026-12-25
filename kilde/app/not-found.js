export const metadata = { title: "Siden finnes ikke" }

export default function NotFound() {
  return (
    <main className="lost">
      <h1>Her ligger det ingenting</h1>
      <p>Siden du leter etter finnes ikke lenger.</p>
      <a className="btn g" href="/">Til forsiden</a>
    </main>
  )
}
