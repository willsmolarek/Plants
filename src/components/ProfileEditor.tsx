import { useState } from 'react';
import { usePlantStore } from '../store/usePlantStore';
import { X, User, Camera } from 'lucide-react';

export const ProfileEditor = ({ onClose }: { onClose: () => void }) => {
    const user = usePlantStore(state => state.user);
    const updateProfile = usePlantStore(state => state.updateProfile);

    const [formData, setFormData] = useState({
        name: user.name || '',
        role: user.role || 'Jardineiro(a)',
        age: user.age || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfile({
            name: formData.name,
            role: formData.role as any,
            age: Number(formData.age) || undefined
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-nature-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-organic shadow-2xl w-full max-w-md p-6 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-nature-400 hover:text-nature-600">
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-serif font-bold text-nature-900 mb-6 flex items-center gap-2">
                    <User className="w-6 h-6" /> Editar Perfil
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex justify-center mb-6">
                        <div className="w-24 h-24 rounded-full bg-nature-100 border-4 border-nature-200 flex items-center justify-center relative cursor-pointer group">
                            {user.avatarUri ? (
                                <img src={user.avatarUri} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <User className="w-10 h-10 text-nature-400" />
                            )}
                            <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="text-white w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-nature-700 mb-1">Como quer ser chamado?</label>
                        <input
                            className="w-full p-3 rounded-xl border border-nature-200 focus:outline-none focus:ring-2 focus:ring-nature-500/50"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Seu nome"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-nature-700 mb-1">Qual seu título?</label>
                        <select
                            className="w-full p-3 rounded-xl border border-nature-200 focus:outline-none focus:ring-2 focus:ring-nature-500/50 bg-white"
                            value={formData.role}
                            onChange={e => setFormData({ ...formData, role: e.target.value as any })}
                        >
                            <option value="Mãe de Planta">Mãe de Planta 🌸</option>
                            <option value="Pai de Planta">Pai de Planta 🌿</option>
                            <option value="Jardineiro(a)">Jardineiro(a) 🍃</option>
                            <option value="Druida">Druida 🧙‍♂️</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-nature-700 mb-1">Idade (Opcional)</label>
                        <input
                            type="number"
                            className="w-full p-3 rounded-xl border border-nature-200 focus:outline-none focus:ring-2 focus:ring-nature-500/50"
                            value={formData.age}
                            onChange={e => setFormData({ ...formData, age: e.target.value })}
                            placeholder="Anos"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-nature-600 hover:bg-nature-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg active:scale-95 mt-4"
                    >
                        Salvar Perfil
                    </button>
                </form>
            </div>
        </div>
    );
};
