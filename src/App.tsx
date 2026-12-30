import { Footer } from "./components/layout/Footer"
import { Header } from "./components/layout/Header"
import { Numbers } from "./components/ui/Numbers"
import { Contato } from "./sections/Contato/SessaoContato"
import { Inicio } from "./sections/Inicio"
import { Sobre } from "./sections/SobreMim/SessaoSobre"

function App() {

  return (
    <>
      <Header />
      <main className="w-full h-auto">
        <Inicio />
        <Numbers />
        <Sobre />
        <Contato />
      </main>
      <Footer />
    </>
  )
}

export default App
