import { Droplets, Sun, AlertCircle } from 'lucide-react';
import type { Plant } from '../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { calculateNextWater } from '../lib/careEngine';
import { cn } from '../lib/utils';

interface PlantCardProps {
    plant: Plant;
    onClick: () => void;
}

export const PlantCard = ({ plant, onClick }: PlantCardProps) => {
    const { nextWaterDate, daysOverdue, isToday } = calculateNextWater(plant, undefined);

    return (
        <div className="bg-white rounded-organic shadow-sm border border-nature-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col cursor-pointer bg-paper-texture" onClick={onClick}>
            <div className="relative h-48 bg-nature-100 shrink-0 overflow-hidden">
                {plant.image.uri ? (
                    <img
                        src={plant.image.uri}
                        alt={plant.name.common}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-nature-50 flex items-center justify-center">
                        <div className="text-nature-300 flex flex-col items-center">
                            <span className="text-4xl">📷</span>
                            <span className="text-xs font-medium mt-2">Sem foto</span>
                        </div>
                    </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-nature-800 uppercase tracking-wider shadow-sm">
                    {plant.location === 'indoor' ? 'Interior' : 'Exterior'}
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4">
                    <h3 className="font-bold text-lg text-nature-900 leading-tight font-serif">{plant.name.common}</h3>
                    {plant.name.nickname && (
                        <p className="text-nature-500 text-sm font-medium">"{plant.name.nickname}"</p>
                    )}
                </div>

                <div className="space-y-3 mb-6">
                    <div className={cn(
                        "flex items-center gap-2 text-sm p-2 rounded-lg transition-all",
                        daysOverdue > 0 ? "bg-red-50 text-red-700 font-medium animate-pulse border border-red-100" :
                            isToday ? "bg-amber-50 text-amber-700 font-medium border border-amber-100" : "bg-nature-50 text-nature-700 border border-nature-100"
                    )}>
                        {daysOverdue > 0 ? <AlertCircle className="w-4 h-4 animate-bounce" /> : <Droplets className="w-4 h-4" />}
                        <span>
                            {daysOverdue > 0 ? `Atrasada ${daysOverdue} dias! 😱` :
                                isToday ? "Regar Hoje! 💧" :
                                    `Regar em ${format(nextWaterDate, 'dd MMM', { locale: ptBR })}`}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-nature-600 px-2">
                        <Sun className="w-4 h-4 text-amber-400" />
                        <span className="capitalize">{plant.requirements.light.type === 'direct' ? 'Sol Pleno' : 'Luz Indireta'}</span>
                    </div>
                </div>

                <div className="mt-auto pt-4 border-t border-nature-50 flex justify-between items-center">
                    <span className="text-xs text-nature-400">Adicionado em {format(new Date(plant.acquisition.date), 'dd MMM', { locale: ptBR })}</span>
                    <span className="text-sm font-medium text-nature-600 group-hover:text-nature-800 transition-colors">Ver Detalhes →</span>
                </div>
            </div>
        </div>
    );
};
