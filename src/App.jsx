import Container from "./components/Container/Container"
import Header from "./sections/Header/Header"

function App() {


  return (
    <div class="min-h-screen bg-[#0C0117] bg-[linear-gradient(180deg,rgba(12,1,23,1)_0%,rgba(21,4,42,1)_60%,rgba(13,1,32,1)_100%)]">
      <Container>
        <Header/>
      </Container>
    </div>
  )
}

export default App
