import NovaTarefa from './components/NovaTarefa'
import Filtro from './components/Filtro'
import ListaTarefas from './components/ListaTarefas'
import './App.css'

export default function App() {
  return (
    <main>
      <h1>Minhas tarefas</h1>
      <NovaTarefa />
      <Filtro />
      <ListaTarefas />
    </main>
  )
}
