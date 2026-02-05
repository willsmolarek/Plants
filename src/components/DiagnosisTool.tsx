import { useState } from 'react';
import taxonomyData from '../data/taxonomy.json';
import { ArrowLeft, Stethoscope, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

type Taxonomy = typeof taxonomyData;
type Part = keyof Taxonomy['sintomas'];

export const DiagnosisTool = () => {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [selectedPart, setSelectedPart] = useState<Part | null>(null);
    const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

    const handlePartSelect = (part: Part) => {
        setSelectedPart(part);
        setStep(2);
    };

    const handleSymptomSelect = (symptom: string) => {
        setSelectedSymptom(symptom);
        setStep(3);
    };

    const reset = () => {
        setStep(1);
        setSelectedPart(null);
        setSelectedSymptom(null);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg border border-nature-100 overflow-hidden min-h-[500px] flex flex-col">
            <div className="bg-nature-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                        <Stethoscope className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Doutor Planta</h2>
                        <p className="text-nature-100 text-sm">Diagnóstico inteligente</p>
                    </div>
                </div>
                {step > 1 && (
                    <button onClick={reset} className="text-white/80 hover:text-white text-sm font-medium">
                        Reiniciar
                    </button>
                )}
            </div>

            <div className="p-8 flex-1 flex flex-col">
                {step === 1 && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-nature-800 text-center">Onde está o problema?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {(Object.keys(taxonomyData.sintomas) as Part[]).map((part) => (
                                <button
                                    key={part}
                                    onClick={() => handlePartSelect(part)}
                                    className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-nature-50 bg-nature-50/50 hover:bg-nature-100 hover:border-nature-200 transition-all gap-3 group"
                                >
                                    <span className="text-3xl group-hover:scale-110 transition-transform">
                                        {part === 'folhas' ? '🍃' : part === 'caules' ? '🪵' : '🐛'}
                                    </span>
                                    <span className="font-bold text-nature-700 capitalize">{part}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && selectedPart && (
                    <div className="space-y-6">
                        <button
                            onClick={() => setStep(1)}
                            className="flex items-center gap-2 text-nature-500 hover:text-nature-700 text-sm mb-4"
                        >
                            <ArrowLeft className="w-4 h-4" /> Voltar
                        </button>

                        <h3 className="text-lg font-semibold text-nature-800 text-center">O que você vê nas {selectedPart}?</h3>

                        <div className="space-y-3">
                            {Object.keys(taxonomyData.sintomas[selectedPart]).map((symptomKey) => (
                                <button
                                    key={symptomKey}
                                    onClick={() => handleSymptomSelect(symptomKey)}
                                    className="w-full text-left p-4 rounded-xl border border-nature-100 hover:bg-nature-50 hover:border-nature-300 transition-colors flex justify-between items-center group"
                                >
                                    <span className="text-nature-800 font-medium capitalize">{symptomKey.replace(/_/g, ' ')}</span>
                                    <div className="w-6 h-6 rounded-full border border-nature-200 group-hover:bg-nature-500 group-hover:border-nature-500 transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 3 && selectedPart && selectedSymptom && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center gap-2 mb-6">
                            <AlertTriangle className="w-6 h-6 text-amber-500" />
                            <h3 className="text-lg font-bold text-nature-900">Resultados Encontrados</h3>
                        </div>

                        <div className="space-y-4">
                            {/* @ts-ignore - Dynamic access needing stricter types but safe here for demo */}
                            {taxonomyData.sintomas[selectedPart][selectedSymptom].map((result: any, idx: number) => (
                                <div key={idx} className="bg-white border rounded-xl p-5 shadow-sm border-l-4" style={{
                                    borderLeftColor: result.probabilidade === 'alta' || result.probabilidade === 'muito_alta'
                                        ? '#ef4444' // red 
                                        : result.probabilidade === 'media'
                                            ? '#f59e0b' // amber
                                            : '#3b82f6' // blue
                                }}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-nature-900">{result.causa}</h4>
                                        <span className={cn(
                                            "text-xs px-2 py-1 rounded-full font-semibold uppercase",
                                            result.probabilidade.includes('alta') ? "bg-red-100 text-red-700" :
                                                result.probabilidade === 'media' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                                        )}>
                                            Prob. {result.probabilidade.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <div className="flex gap-3 text-nature-600 text-sm mt-3 bg-nature-50/50 p-3 rounded-lg">
                                        <CheckCircle2 className="w-5 h-5 text-nature-600 shrink-0" />
                                        <p>{result.solucao}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button onClick={reset} className="w-full py-4 text-center text-nature-600 font-medium hover:underline mt-4">
                            Fazer outro diagnóstico
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
