import { useRecoilState, useRecoilValue } from 'recoil'
import { tarefasState } from '../atoms/tarefasAtom'
import { tarefasFiltradasState } from '../selectors/tarefasFiltradas'

export default function ListaTarefas() {
  const [tarefas, setTarefas] = useRecoilState(tarefasState)
  const filtradas = useRecoilValue(tarefasFiltradasState)

  function alternar(id) {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function remover(id) {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  if (filtradas.length === 0) return <p>Nenhuma tarefa aqui.</p>

  return (
    <ul>
      {filtradas.map((t) => (
        <li key={t.id}>
          <label>
            <input type="checkbox" checked={t.concluida} onChange={() => alternar(t.id)} />
            <span className={t.concluida ? 'feita' : ''}>{t.texto}</span>
          </label>
          <button onClick={() => remover(t.id)}>Remover</button>
        </li>
      ))}
    </ul>
  )
}
