import HomeRoute from "@/components/journey/routes/HomeRoute"
import Data from "@/components/site/Data"
import ld from "@/data/ld-forside.json"
import Innhold from "@/components/innhold/Innhold"

export default function Home() {
  return (
    <>
      <Data json={ld} />
      <HomeRoute />
      <Innhold />
    </>
  )
}
