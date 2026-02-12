"use client";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { DollarSign, TrendingUp, TrendingDown, CheckCircle, Clock } from 'lucide-react';

// Dados para os gráficos
const dadosFinanceiros = [
  { mes: 'Jan', faturamento: 45000, despesas: 32000 },
  { mes: 'Fev', faturamento: 52000, despesas: 35000 },
  { mes: 'Mar', faturamento: 48000, despesas: 38000 },
  { mes: 'Abr', faturamento: 61000, despesas: 42000 },
  { mes: 'Mai', faturamento: 55000, despesas: 40000 },
  { mes: 'Jun', faturamento: 67000, despesas: 45000 },
];

const dadosVeiculos = [
  { status: 'Em Rota', quantidade: 12, cor: '#3b82f6' },
  { status: 'Disponível', quantidade: 8, cor: '#10b981' },
  { status: 'Manutenção', quantidade: 3, cor: '#f59e0b' },
  { status: 'Indisponível', quantidade: 2, cor: '#ef4444' },
];

const dadosCargas = [
  { status: 'Entregues', valor: 248 },
  { status: 'Pendentes', valor: 42 },
];

const cargasRecentes = [
  { id: '#CRG-1234', destino: 'São Paulo - SP', status: 'Em Trânsito', data: '20/12/2025' },
  { id: '#CRG-1235', destino: 'Rio de Janeiro - RJ', status: 'Entregue', data: '20/12/2025' },
  { id: '#CRG-1236', destino: 'Belo Horizonte - MG', status: 'Pendente', data: '19/12/2025' },
  { id: '#CRG-1237', destino: 'Curitiba - PR', status: 'Em Trânsito', data: '19/12/2025' },
];
export default function Dashboard() {
  return (
    <>
      <div className="bg-gray-900 p-1">
        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-600 rounded-lg">
                <DollarSign className="text-white" size={24} />
              </div>
              <TrendingUp className="text-green-500" size={20} />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Faturamento (Jun)</h3>
            <p className="text-2xl font-bold text-white">R$ 67.000</p>
            <p className="text-green-500 text-sm mt-2">+21.8% vs mês anterior</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-600 rounded-lg">
                <TrendingDown className="text-white" size={24} />
              </div>
              <TrendingDown className="text-red-500" size={20} />
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Despesas (Jun)</h3>
            <p className="text-2xl font-bold text-white">R$ 45.000</p>
            <p className="text-red-500 text-sm mt-2">+12.5% vs mês anterior</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-600 rounded-lg">
                <CheckCircle className="text-white" size={24} />
              </div>
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Cargas Entregues</h3>
            <p className="text-2xl font-bold text-white">248</p>
            <p className="text-gray-400 text-sm mt-2">Este mês</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-600 rounded-lg">
                <Clock className="text-white" size={24} />
              </div>
            </div>
            <h3 className="text-gray-400 text-sm mb-1">Cargas Pendentes</h3>
            <p className="text-2xl font-bold text-white">42</p>
            <p className="text-gray-400 text-sm mt-2">Em andamento</p>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gráfico Faturamento vs Despesas */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-6">Faturamento vs Despesas</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dadosFinanceiros}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="mes" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="faturamento" stroke="#3b82f6" strokeWidth={2} name="Faturamento" />
                <Line type="monotone" dataKey="despesas" stroke="#ef4444" strokeWidth={2} name="Despesas" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico Status dos Veículos */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-6">Status dos Veículos</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dadosVeiculos}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, quantidade }) => `${status}: ${quantidade}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="quantidade"
                >
                  {dadosVeiculos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cor} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico Cargas e Tabela */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gráfico Cargas Entregues vs Pendentes */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-6">Cargas do Mês</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosCargas}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="status" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                />
                <Bar dataKey="valor" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Tabela de Cargas Recentes */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 lg:col-span-2">
            <h3 className="text-xl font-semibold text-white mb-6">Cargas Recentes</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left text-gray-400 font-medium pb-3">ID</th>
                    <th className="text-left text-gray-400 font-medium pb-3">Destino</th>
                    <th className="text-left text-gray-400 font-medium pb-3">Status</th>
                    <th className="text-left text-gray-400 font-medium pb-3">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {cargasRecentes.map((carga, idx) => (
                    <tr key={idx} className="border-b border-gray-700">
                      <td className="py-4 text-white font-medium">{carga.id}</td>
                      <td className="py-4 text-gray-300">{carga.destino}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${carga.status === 'Entregue' ? 'bg-green-600 text-white' :
                          carga.status === 'Em Trânsito' ? 'bg-blue-600 text-white' :
                            'bg-yellow-600 text-white'
                          }`}>
                          {carga.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-400">{carga.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}