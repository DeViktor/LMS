import { Search } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-gray-800 border-b h-[69px] border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm text-gray-400">Bem-vindo de volta,</h2>
                    <p className="text-lg font-semibold text-white">Painel de Controle</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="bg-gray-700 text-white placeholder-gray-400 px-4 py-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
                    </div>
                    <button className="relative p-2 hover:bg-gray-700 rounded-lg transition-colors">
                        <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}