import { useRecoilState } from 'recoil'
import { filtroState } from '../atoms/filtroAtom'

const opcoes = [
  { valor: 'todas', nome: 'Todas' },
  { valor: 'concluidas', nome: 'Concluídas' },
  { valor: 'pendentes', nome: 'Pendentes' },
]

export default function Filtro() {
  const [filtro, setFiltro] = useRecoilState(filtroState)

  return (
    <div className="filtro">
      {opcoes.map((opcao) => (
        <button
          key={opcao.valor}
          className={filtro === opcao.valor ? 'ativo' : ''}
          onClick={() => setFiltro(opcao.valor)}
        >
          {opcao.nome}
        </button>
      ))}
    </div>
  )
}
