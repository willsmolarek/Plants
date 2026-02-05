import { X, Trophy, Sprout, Droplets, Gift, DollarSign, Skull } from 'lucide-react';

export const XPGuide = ({ onClose }: { onClose: () => void }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-nature-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-organic shadow-2xl w-full max-w-sm p-6 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-nature-400 hover:text-nature-600">
                    <X className="w-6 h-6" />
                </button>

                <div className="text-center mb-6">
                    <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                    <h2 className="text-2xl font-serif font-bold text-nature-900">Como ganhar XP?</h2>
                    <p className="text-nature-500 text-sm">Suba de nível e torne-se um Druida!</p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-3 bg-nature-50 rounded-xl border border-nature-100 transform hover:scale-105 transition-transform">
                        <div className="bg-nature-100 p-2 rounded-lg"><Sprout className="w-5 h-5 text-nature-600" /></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-nature-900">Nova Planta</h4>
                            <p className="text-xs text-nature-500">Adicionar ao jardim</p>
                        </div>
                        <span className="font-bold text-nature-600 bg-nature-200 px-2 py-1 rounded-md">+50 XP</span>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-xl border border-blue-100 transform hover:scale-105 transition-transform">
                        <div className="bg-blue-100 p-2 rounded-lg"><Droplets className="w-5 h-5 text-blue-600" /></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-nature-900">Cuidar</h4>
                            <p className="text-xs text-nature-500">Regar, Adubar...</p>
                        </div>
                        <span className="font-bold text-blue-600 bg-blue-200 px-2 py-1 rounded-md">+10 XP</span>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-xl border border-purple-100 transform hover:scale-105 transition-transform">
                        <div className="bg-purple-100 p-2 rounded-lg"><Gift className="w-5 h-5 text-purple-600" /></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-nature-900">Presentear</h4>
                            <p className="text-xs text-nature-500">Dar uma planta</p>
                        </div>
                        <span className="font-bold text-purple-600 bg-purple-200 px-2 py-1 rounded-md">+40 XP</span>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-amber-50 rounded-xl border border-amber-100 transform hover:scale-105 transition-transform">
                        <div className="bg-amber-100 p-2 rounded-lg"><DollarSign className="w-5 h-5 text-amber-600" /></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-nature-900">Vender</h4>
                            <p className="text-xs text-nature-500">Fazer negócio</p>
                        </div>
                        <span className="font-bold text-amber-600 bg-amber-200 px-2 py-1 rounded-md">+30 XP</span>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-red-50 rounded-xl border border-red-100 opacity-80 hover:opacity-100 transition-opacity">
                        <div className="bg-red-100 p-2 rounded-lg"><Skull className="w-5 h-5 text-red-600" /></div>
                        <div className="flex-1">
                            <h4 className="font-bold text-nature-900">Morreu</h4>
                            <p className="text-xs text-nature-500">Acontece...</p>
                        </div>
                        <span className="font-bold text-red-600 bg-red-200 px-2 py-1 rounded-md">-50 XP</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
