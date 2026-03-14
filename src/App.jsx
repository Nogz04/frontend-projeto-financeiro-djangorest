import React, { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [transacoes, setTransacoes] = useState([])
  const [resumo, setResumo] = useState({ receitas: 0, despesas: 0, saldo: 0 })
  const [novaTransacao, setNovaTransacao] = useState({
    descricao: '', valor: '', categoria: '', tipo: 'ENTRADA'
  });
  const [editandoId, setEditandoId] = useState(null)

  // Estados para filtro
  const [busca, setBusca] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')

  const buscarTransacoes = async () => {
    let url = 'http://127.0.0.1:8000/api/transacoes/';
    const params = new URLSearchParams();
    if (busca) params.append('search', busca);
    if (filtroTipo) params.append('tipo', filtroTipo);

    const stringParams = params.toString();
    if (stringParams) {
      url += `?${stringParams}`;
    }

    const resposta = await axios.get(url)
    setTransacoes(resposta.data)
  }

  const buscarResumo = async () => {
    const resposta = await axios.get('http://127.0.0.1:8000/api/transacoes/resumo/')
    setResumo(resposta.data)
  }

  useEffect(() => {
    buscarTransacoes()
    buscarResumo()
  }, [busca, filtroTipo])

  const salvarTransacao = async (e) => {
    e.preventDefault()
    if (editandoId) {
      await axios.put(`http://127.0.0.1:8000/api/transacoes/${editandoId}/`, novaTransacao)
    } else {
      await axios.post('http://127.0.0.1:8000/api/transacoes/', novaTransacao)
    }
    setNovaTransacao({ descricao: '', valor: '', categoria: '', tipo: 'ENTRADA' })
    setEditandoId(null)
    buscarTransacoes()
    buscarResumo()
  }

  const iniciarEdicao = (t) => {
    setEditandoId(t.id)
    setNovaTransacao({
      descricao: t.descricao,
      valor: t.valor,
      categoria: t.categoria,
      tipo: t.tipo
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelarEdicao = () => {
    setEditandoId(null)
    setNovaTransacao({ descricao: '', valor: '', categoria: '', tipo: 'ENTRADA' })
  }

  const deletarTransacao = async (id) => {
    if (window.confirm("Tem certeza que deseja remover esta transação?")) {
      await axios.delete(`http://127.0.0.1:8000/api/transacoes/${id}/`)
      buscarTransacoes()
      buscarResumo()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50  p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* --- CABEÇALHO / TÍTULO --- */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-xl mb-8 flex items-center justify-between text-white">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Controle Financeiro
            </h1>
            <p className="text-blue-100 mt-1 text-sm md:text-base font-medium">
              Gerencie suas receitas e despesas com inteligência
            </p>
          </div>
          <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm hidden md:block">
            <span className="text-3xl">💸</span>
          </div>
        </div>

        {/* --- RESUMO --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-green-500">
            <h2 className="text-gray-500 font-bold uppercase text-sm">Receitas</h2>
            <p className="text-2xl font-bold text-green-600">R$ {Number(resumo.receitas).toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-red-500">
            <h2 className="text-gray-500 font-bold uppercase text-sm">Despesas/Fatura</h2>
            <p className="text-2xl font-bold text-red-600">R$ {Number(resumo.despesas).toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-blue-500">
            <h2 className="text-gray-500 font-bold uppercase text-sm">Saldo</h2>
            <p className="text-2xl font-bold text-blue-600">R$ {Number(resumo.saldo).toFixed(2)}</p>
          </div>
        </div>

        {/* --- FORMULÁRIO DE CADASTRO / EDIÇÃO --- */}
        <form onSubmit={salvarTransacao} className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-700">
            {editandoId ? "✏️ Editar Transação" : "➕ Nova Transação"}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <input
              type="text" placeholder="Descrição (ex: Salário)"
              className="border p-2 rounded focus:outline-blue-500"
              value={novaTransacao.descricao}
              onChange={(e) => setNovaTransacao({ ...novaTransacao, descricao: e.target.value })}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number" placeholder="Valor (R$)"
                className="border p-2 rounded"
                value={novaTransacao.valor}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, valor: e.target.value })}
                required
              />
              <select
                className="border p-2 rounded"
                value={novaTransacao.tipo}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, tipo: e.target.value })}
              >
                <option value="ENTRADA">Receita</option>
                <option value="SAIDA">Despesa</option>
              </select>
            </div>
            <input
              type="text" placeholder="Categoria (ex: Lazer)"
              className="border p-2 rounded"
              value={novaTransacao.categoria}
              onChange={(e) => setNovaTransacao({ ...novaTransacao, categoria: e.target.value })}
              required
            />

            <div className="flex gap-2 mt-2">
              <button type="submit" className={`flex-1 text-white font-bold py-2 rounded transition ${editandoId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                {editandoId ? "Atualizar Transação" : "Adicionar Transação"}
              </button>
              {editandoId && (
                <button type="button" onClick={cancelarEdicao} className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 rounded transition">
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </form>

        {/* --- FILTROS --- */}
        <div className="bg-white p-4 rounded-xl shadow-lg mb-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="🔎 Buscar por descrição ou categoria..."
            className="border p-2 rounded flex-1 focus:outline-blue-500"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <select
            className="border p-2 rounded focus:outline-blue-500"
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
          >
            <option value="">Todos os Tipos</option>
            <option value="ENTRADA">Apenas Receitas</option>
            <option value="SAIDA">Apenas Despesas</option>
          </select>
        </div>

        {/* --- LISTA DE TRANSAÇÕES --- */}
        <div className="space-y-4">
          {transacoes.length === 0 && (
            <p className="text-center text-gray-500 py-4">Nenhuma transação encontrada.</p>
          )}
          {transacoes.map((t) => (
            <div key={t.id} className={`bg-white p-4 rounded-lg shadow flex justify-between items-center border-r-4 ${t.tipo === 'ENTRADA' ? 'border-green-500' : 'border-red-500'}`}>
              <div className="flex-1">
                <p className="font-bold text-gray-700 uppercase text-xs">{t.categoria}</p>
                <p className="text-lg text-gray-600">{t.descricao}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className={`text-xl font-bold ${t.tipo === 'ENTRADA' ? 'text-green-600' : 'text-red-600'}`}>
                  {t.tipo === 'ENTRADA' ? '+' : '-'} R$ {Number(t.valor).toFixed(2)}
                </p>
                <div className="flex gap-3 border-l-2 pl-4 border-gray-100">
                  <button
                    onClick={() => iniciarEdicao(t)}
                    title="Editar"
                    className="text-2xl hover:scale-110 transition-transform hover:opacity-80"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deletarTransacao(t.id)}
                    title="Excluir"
                    className="text-2xl hover:scale-110 transition-transform hover:opacity-80"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App