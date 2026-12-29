import { selector } from 'recoil'
import { tarefasState } from '../atoms/tarefasAtom'
import { filtroState } from '../atoms/filtroAtom'

export const tarefasFiltradasState = selector({
  key: 'tarefasFiltradasState',
  get: ({ get }) => {
    const tarefas = get(tarefasState)
    const filtro = get(filtroState)

    if (filtro === 'concluidas') return tarefas.filter((t) => t.concluida)
    if (filtro === 'pendentes') return tarefas.filter((t) => !t.concluida)
    return tarefas
  },
})
