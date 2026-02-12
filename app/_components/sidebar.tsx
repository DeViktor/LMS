"use client";
import { Package, Truck, DollarSign, Users, Search, PlusCircle, LogIn, LogOut, Settings, FileText, Car, Menu, X, ChartArea, ChartColumnBig } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';



const menuItems = [
    {
        categoria: 'DashBoard',
        icone: ChartColumnBig,
        items: [
            { id: 'dashboard', label: 'Dashboard', icone: ChartArea },
        ]
    },
    {
        categoria: 'Cargas',
        icone: Package,
        items: [
            { id: 'rastreio', label: 'Rastreio', icone: Search },
            { id: 'entrada', label: 'Entrada', icone: LogIn },
            { id: 'saida', label: 'Saída', icone: LogOut },
            { id: 'nova-carga', label: 'Nova Carga', icone: PlusCircle },
        ]
    },
    {
        categoria: 'Financeiro',
        icone: DollarSign,
        items: [
            { id: 'contas-pagar', label: 'Contas a Pagar', icone: FileText },
            { id: 'contas-receber', label: 'Contas a Receber', icone: FileText },
        ]
    },
    {
        categoria: 'Transporte',
        icone: Truck,
        items: [
            { id: 'veiculos', label: 'Veículos', icone: Car },
            { id: 'motoristas', label: 'Motoristas', icone: Users },
        ]
    },
    {
        categoria: 'Sistema',
        icone: Settings,
        items: [
            { id: 'usuarios', label: 'Usuários', icone: Users },
            { id: 'preferencias', label: 'Preferências', icone: Settings },
        ]
    },
];
export default function SideBar() {
    const [menuAberto, setMenuAberto] = useState(true);
    const [paginaAtiva, setPaginaAtiva] = useState('DashBoard');
    return (
        <aside className={`${menuAberto ? 'w-64' : 'w-20'} bg-gray-800 border-r border-gray-700 transition-all duration-300 flex flex-col`}>
            {/* Header do Menu */}
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                {menuAberto && (
                    <div className="flex items-center gap-2">
                        <Truck className="text-blue-500" size={28} />
                        <h2 className="text-xl font-bold text-white">Load System</h2>
                    </div>
                )}
                <button
                    onClick={() => setMenuAberto(!menuAberto)}
                    className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                    {menuAberto ? <X className="text-gray-400" size={20} /> : <Menu className="text-gray-400" size={20} />}
                </button>
            </div>

            {/* Items do Menu */}
            <nav className="flex-1 overflow-y-auto py-4 no-scrollbar">
                {menuItems.map((categoria, idx) => (
                    <div key={idx} className="mb-6">
                        {menuAberto && (
                            <div className="px-4 mb-2 flex items-center gap-2">
                                <categoria.icone className="text-gray-500" size={16} />                               
                                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        {categoria.categoria}
                                    </h3>

                            </div>
                        )}
                        {!menuAberto && (
                            <div className="px-4 mb-2 flex justify-center">
                                <categoria.icone className="text-gray-500" size={20} />
                            </div>
                        )}
                        <div className="space-y-1 px-2">
                            {categoria.items.map((item) => {
                                const ItemIcone = item.icone;
                                return (
                                    <Link href={"/sys/" + item.id} key={item.id}>
                                    <button
                                        key={item.id}
                                        onClick={() => setPaginaAtiva(item.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${paginaAtiva === item.id
                                            ? 'bg-blue-600 text-white'
                                            : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                            }`}
                                    >
                                        <ItemIcone size={20} className="flex-shrink-0" />
                                        {menuAberto && <span className="text-sm font-medium">{item.label}</span>}
                                    </button>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Footer do Menu */}
            <div className="p-4 border-t border-gray-700">
                <div className={`flex items-center gap-3 ${!menuAberto && 'justify-center'}`}>
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                        U
                    </div>
                    {menuAberto && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">Usuário Admin</p>
                            <p className="text-xs text-gray-400 truncate">admin@translog.com</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    )
}