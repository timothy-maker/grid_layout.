import './App.css'

function App() {
  return (
    <div className="container">
      {/* HEADER SECTION */}
      <div className="row-wrapper blue-border">
        <div className="box orange"></div>
        <div className="name-container red-border">
          <div className="box pink">Laurendeyn</div>
          <div className="box pink">Aquino</div>
        </div>
        <div className="box orange"></div>
      </div>

      {/* MAIN BODY SECTION */}
      <div className="main-content">
        <div className="box pink large"></div>
        <div className="side-stack">
          <div className="box pink"></div>
          <div className="box pink"></div>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <div className="row-wrapper blue-border footer-grid">
        <div className="box purple"></div>
        <div className="box orange">C-PCIT9</div>
        <div className="box orange">BSIT-3B</div>
        <div className="box purple"></div>
      </div>
    </div>
  )
}

export default App