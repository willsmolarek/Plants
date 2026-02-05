import type { Plant } from '../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { X, Droplets, Sun, Scan, Heart, ShieldAlert, Sparkles, Utensils, DollarSign, Gift, Skull } from 'lucide-react';
import { usePlantStore } from '../store/usePlantStore';

interface PlantDetailsProps {
    plant: Plant;
    onClose: () => void;
}

export const PlantDetails = ({ plant, onClose }: PlantDetailsProps) => {
    const setPlantStatus = usePlantStore(state => state.setPlantStatus);

    // Safe access to details for legacy data
    const legacyPlant = plant as any;
    const details = plant.details || {
        rarity: 0,
        mysticalProperties: undefined,
        culinaryUses: undefined,
        curiosities: legacyPlant.curiosities || []
    };

    const handleStatusChange = (status: 'sold' | 'gifted' | 'dead') => {
        const verb = status === 'sold' ? 'vendida' : status === 'gifted' ? 'doada' : 'morta';
        if (window.confirm(`Confirmar que a planta foi ${verb}?`)) {
            setPlantStatus(plant.id, status);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-nature-900/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-organic shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative flex flex-col md:flex-row overflow-hidden border border-nature-200">

                {/* Close Button Mobile */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/50 backdrop-blur rounded-full md:hidden text-nature-900"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Image Side */}
                <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-nature-100">
                    <img
                        src={plant.image.uri || "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=800"}
                        alt={plant.name.common}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nature-900/60 to-transparent flex flex-col justify-end p-6 md:p-8">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-1 shadow-sm">{plant.name.common}</h2>
                        {plant.name.scientific && (
                            <p className="text-nature-100 text-sm italic font-medium">{plant.name.scientific}</p>
                        )}
                    </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 p-6 md:p-8 bg-paper-texture overflow-y-auto">
                    <div className="hidden md:flex justify-between items-start mb-6">
                        <div>
                            {plant.name.nickname && (
                                <span className="inline-block px-3 py-1 bg-nature-100 text-nature-700 rounded-full text-sm font-bold tracking-wide">
                                    {plant.name.nickname}
                                </span>
                            )}
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-nature-100 rounded-full text-nature-400 hover:text-nature-600 transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-8">
                        {/* Main Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-nature-50/50 rounded-2xl border border-nature-100 flex items-start gap-3">
                                <Droplets className="w-5 h-5 text-blue-500 mt-1" />
                                <div>
                                    <p className="text-xs font-bold text-nature-400 uppercase tracking-widest">Água</p>
                                    <p className="text-nature-800 font-medium">A cada {plant.requirements.water.frequencyDays} dias</p>
                                </div>
                            </div>
                            <div className="p-4 bg-nature-50/50 rounded-2xl border border-nature-100 flex items-start gap-3">
                                <Sun className="w-5 h-5 text-amber-500 mt-1" />
                                <div>
                                    <p className="text-xs font-bold text-nature-400 uppercase tracking-widest">Luz</p>
                                    <p className="text-nature-800 font-medium capitalize">{plant.requirements.light.type === 'direct' ? 'Sol Pleno' : 'Indireta a Baixa'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Phase 3: Mystical & Culinary & Rarity */}
                        <div className="grid grid-cols-1 gap-4">
                            {details.mysticalProperties && (
                                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <Sparkles className="w-16 h-16 text-purple-600" />
                                    </div>
                                    <h4 className="text-purple-900 font-bold font-serif mb-1 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4" /> Energia Mística
                                    </h4>
                                    <p className="text-purple-700 text-sm leading-relaxed">{details.mysticalProperties}</p>
                                </div>
                            )}

                            {details.culinaryUses && (
                                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 relative overflow-hidden">
                                    <h4 className="text-orange-900 font-bold font-serif mb-1 flex items-center gap-2">
                                        <Utensils className="w-4 h-4" /> Verdes na Cozinha
                                    </h4>
                                    <p className="text-orange-700 text-sm leading-relaxed">{details.culinaryUses}</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-nature-50 p-4 rounded-xl border border-nature-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-nature-400 uppercase tracking-widest">Nível de Raridade</span>
                                <span className="text-nature-900 font-bold">{details.rarity}/100</span>
                            </div>
                            <div className="h-2 w-full bg-nature-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-nature-400 to-amber-400 rounded-full"
                                    style={{ width: `${details.rarity}%` }}
                                />
                            </div>
                        </div>

                        {/* Properties (Tags) */}
                        <div className="flex flex-wrap gap-2">
                            {plant.attributes.isPetFriendly ? (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-sm font-medium border border-green-100">
                                    <Heart className="w-4 h-4" /> Pet Friendly
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-sm font-medium border border-red-100">
                                    <ShieldAlert className="w-4 h-4" /> Tóxica para Pets
                                </div>
                            )}
                            {plant.attributes.isMedicinal && (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
                                    <Sparkles className="w-4 h-4" /> Medicinal
                                </div>
                            )}
                        </div>

                        {/* Curiosities */}
                        {details.curiosities && details.curiosities.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="font-serif text-xl font-bold text-nature-900 border-b border-nature-100 pb-2">Sabia dessa?</h3>
                                <ul className="space-y-4">
                                    {details.curiosities.map((item, idx) => (
                                        <li key={idx} className="flex gap-3 text-nature-600 leading-relaxed">
                                            <span className="text-xl">🌿</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Lifecycle Actions (Phase 4) */}
                        <div className="pt-6 mt-6 border-t border-nature-100">
                            <h4 className="text-sm font-bold text-nature-500 uppercase tracking-widest mb-3">Ciclo de Vida</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => handleStatusChange('sold')}
                                    className="p-3 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-xl text-xs font-bold border border-amber-200 transition-colors flex flex-col items-center gap-1"
                                >
                                    <DollarSign className="w-4 h-4" /> Vender (+30 XP)
                                </button>
                                <button
                                    onClick={() => handleStatusChange('gifted')}
                                    className="p-3 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-xl text-xs font-bold border border-purple-200 transition-colors flex flex-col items-center gap-1">
                                    <Gift className="w-4 h-4" /> Presentear (+40 XP)
                                </button>
                                <button
                                    onClick={() => handleStatusChange('dead')}
                                    className="p-3 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold border border-red-200 transition-colors flex flex-col items-center gap-1">
                                    <Skull className="w-4 h-4" /> Morreu (-50 XP)
                                </button>
                            </div>
                        </div>

                        {/* Footer Metadata */}
                        <div className="pt-6 mt-6 border-t border-nature-100 flex items-center justify-between text-xs text-nature-400">
                            <div className="flex items-center gap-2">
                                <Scan className="w-4 h-4" />
                                ID: {plant.id.substring(0, 8)}
                            </div>
                            <span>Adquirida em {format(new Date(plant.acquisition.date), 'dd MMM yyyy', { locale: ptBR })}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
