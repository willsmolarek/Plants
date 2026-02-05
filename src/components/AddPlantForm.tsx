import { useState } from 'react';
import { usePlantStore } from '../store/usePlantStore';
import type { Plant } from '../types';
import { X, ArrowLeft, Leaf, Camera } from 'lucide-react';
import { PlantSelector } from './PlantSelector';
import type { PlantTemplate } from '../data/commonPlants';
import { cn } from '../lib/utils';

// Simple ID generator
const generateId = () => Math.random().toString(36).substring(2, 9);

export const AddPlantForm = ({ onClose }: { onClose: () => void }) => {
    const addPlant = usePlantStore((state) => state.addPlant);
    const [step, setStep] = useState<1 | 2>(1);
    const [selectedTemplate, setSelectedTemplate] = useState<PlantTemplate | null>(null);

    // V3: Image and Nickname prioritized
    const [formData, setFormData] = useState<{
        nickname: string;
        location: 'indoor' | 'outdoor';
        imageUri: string;
    }>({
        nickname: '',
        location: 'indoor',
        imageUri: '',
    });

    const handleSelect = (template: PlantTemplate) => {
        setSelectedTemplate(template);
        // User must provide their own photo. No default image is set.
        setFormData(prev => ({ ...prev, imageUri: '' }));
        setStep(2);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedTemplate) return;

        const newPlant: Plant = {
            id: generateId(),
            name: {
                common: selectedTemplate.commonName,
                scientific: selectedTemplate.scientificName,
                nickname: formData.nickname,
            },
            image: {
                uri: formData.imageUri,
                lastUpdated: new Date()
            },
            acquisition: {
                date: new Date(),
            },
            location: formData.location,
            requirements: {
                water: {
                    frequencyDays: selectedTemplate.care.watering.frequencyDays,
                    seasonality: { winterModifier: 1 }
                },
                light: {
                    type: selectedTemplate.care.light.type,
                    luxOptimalRange: [0, 0] // mocked
                },
                humidity: { minPercentage: selectedTemplate.care.humidity.minPercentage },
                soil: { description: 'Padrão' }
            },
            health: { status: 'healthy' },
            attributes: {
                isPetFriendly: selectedTemplate.properties.petFriendly,
                isMedicinal: selectedTemplate.properties.medicinal,
            },
            details: selectedTemplate.details,
            // Phase 4: Lifecycle status
            status: 'active'
        };

        addPlant(newPlant);
        onClose();
    };

    return (
        <div className="bg-white p-6 rounded-organic shadow-xl border border-nature-200 max-w-2xl mx-auto relative overflow-hidden">
            {/* Texture overlay */}
            <div className="absolute inset-0 bg-paper-texture opacity-50 pointer-events-none" />

            <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        {step === 2 && (
                            <button onClick={() => setStep(1)} className="p-1 hover:bg-nature-100 rounded-full -ml-2 mr-1">
                                <ArrowLeft className="w-5 h-5 text-nature-600" />
                            </button>
                        )}
                        <h2 className="text-2xl font-serif font-bold text-nature-900">
                            {step === 1 ? 'Qual é a planta?' : 'Detalhes dela'}
                        </h2>
                    </div>
                    <button onClick={onClose} className="text-nature-400 hover:text-nature-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {step === 1 ? (
                    <PlantSelector onSelect={handleSelect} />
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* V3: Photo Area Prominent */}
                        <div className="relative group cursor-pointer overflow-hidden rounded-2xl bg-nature-100 h-48 border-2 border-dashed border-nature-300 hover:border-nature-500 transition-colors flex items-center justify-center">
                            {formData.imageUri && (
                                <img src={formData.imageUri} alt="" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                            )}
                            <div className="relative z-10 flex flex-col items-center bg-white/80 p-3 rounded-xl backdrop-blur-sm">
                                <Camera className="w-8 h-8 text-nature-600 mb-1" />
                                <span className="text-xs font-bold text-nature-700">Alterar Foto</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-nature-800 mb-2">Como você vai chamar ela?</label>
                                <input
                                    className="w-full p-4 rounded-xl border border-nature-200 focus:outline-none focus:ring-2 focus:ring-nature-500/50 bg-white shadow-sm font-serif text-lg"
                                    placeholder="Ex: Jorginho, A Poderosa..."
                                    value={formData.nickname}
                                    onChange={e => setFormData({ ...formData, nickname: e.target.value })}
                                    autoFocus
                                />
                                <p className="text-xs text-nature-400 mt-2 ml-1">Espécie: {selectedTemplate?.commonName}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-nature-800 mb-2">Onde ela vai morar?</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, location: 'indoor' })}
                                        className={cn(
                                            "p-3 rounded-xl border flex flex-col items-center gap-2 transition-all",
                                            formData.location === 'indoor' ? "bg-nature-100 border-nature-500 text-nature-900" : "bg-white border-nature-200 text-nature-500 hover:border-nature-300"
                                        )}
                                    >
                                        <span>🏠</span>
                                        <span className="font-medium">Dentro</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, location: 'outdoor' })}
                                        className={cn(
                                            "p-3 rounded-xl border flex flex-col items-center gap-2 transition-all",
                                            formData.location === 'outdoor' ? "bg-nature-100 border-nature-500 text-nature-900" : "bg-white border-nature-200 text-nature-500 hover:border-nature-300"
                                        )}
                                    >
                                        <span>🌤️</span>
                                        <span className="font-medium">Jardim</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-nature-600 hover:bg-nature-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-nature-600/20 active:scale-95 flex justify-center items-center gap-2"
                            >
                                <Leaf className="w-5 h-5" />
                                Plantar no Jardim (+50 XP)
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};
