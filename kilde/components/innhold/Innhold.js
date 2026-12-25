import Bedrift from "./Bedrift"
import Entreprenor from "./Entreprenor"
import "./innhold.css"

// Alt under turen: lyst, som morgenen etter at pulten er ryddet.
export default function Innhold() {
  return (
    <div id="innhold" className="innhold" tabIndex={-1}>
      <div className="for-b"><Bedrift /></div>
      <div className="for-g"><Entreprenor /></div>
    </div>
  )
}
