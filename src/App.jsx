import { ReactLenis } from "lenis/react";
import SpotlightSection from "./components/Spotlight"

function App() {
  return (
      <ReactLenis root>
          <section className="intro">
              <h1>Kaitonote Animation</h1>
          </section>

          <SpotlightSection />

          <section className="outro">
              <h1>Visit <a href="https://ore.codes">ore.codes</a> for more</h1>
          </section>
      </ReactLenis>
  )
}

export default App
