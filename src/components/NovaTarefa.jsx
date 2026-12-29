import { useState } from 'react'
import { useRecoilState } from 'recoil'
import { tarefasState } from '../atoms/tarefasAtom'

export default function NovaTarefa() {
  const [texto, setTexto] = useState('')
  const [tarefas, setTarefas] = useRecoilState(tarefasState)

  function adicionar(evento) {
    evento.preventDefault()
    if (!texto.trim()) return
    setTarefas([...tarefas, { id: Date.now(), texto: texto.trim(), concluida: false }])
    setTexto('')
  }

  return (
    <form onSubmit={adicionar} className="formulario">
      <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nova tarefa" />
      <button>Adicionar</button>
    </form>
  )
}
