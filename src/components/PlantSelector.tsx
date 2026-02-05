import { useState } from 'react';
import { commonPlants, type PlantTemplate } from '../data/commonPlants';
import { Search, Sprout } from 'lucide-react';

interface PlantSelectorProps {
    onSelect: (plant: PlantTemplate) => void;
}

export const PlantSelector = ({ onSelect }: PlantSelectorProps) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPlants = commonPlants.filter(p =>
        p.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-nature-400 w-5 h-5" />
                <input
                    autoFocus
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-nature-200 focus:outline-none focus:ring-2 focus:ring-nature-500/50 bg-white"
                    placeholder="Buscar planta (ex: Jiboia, Monstera)..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredPlants.map((plant, idx) => (
                    <button
                        key={idx}
                        onClick={() => onSelect(plant)}
                        className="flex flex-col items-center p-3 rounded-xl border border-nature-100 bg-white hover:border-nature-300 hover:shadow-md transition-all group text-center h-full"
                    >
                        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-3 border-2 border-nature-100 bg-nature-50 group-hover:bg-nature-100 group-hover:border-nature-200 transition-colors">
                            <span className="text-4xl filter drop-shadow-sm transform group-hover:scale-110 transition-transform">{plant.emoji}</span>
                        </div>
                        <h4 className="font-bold text-nature-800 text-sm">{plant.commonName}</h4>
                        <p className="text-xs text-nature-500 italic">{plant.scientificName}</p>
                    </button>
                ))}
                {filteredPlants.length === 0 && (
                    <div className="col-span-full py-10 text-center text-nature-500">
                        <Sprout className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p>Nenhuma planta encontrada.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
