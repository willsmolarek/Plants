import { useState } from 'react';
import { Layout } from './components/Layout';
import { usePlantStore } from './store/usePlantStore';
import type { Plant } from './types';
import { PlantCard } from './components/PlantCard';
import { AddPlantForm } from './components/AddPlantForm';
import { DiagnosisTool } from './components/DiagnosisTool';
import { PlantDetails } from './components/PlantDetails';
import { Plus, Sprout } from 'lucide-react';

import { UserProfileBar } from './components/UserProfileBar';

function App() {
  const [view, setView] = useState<'garden' | 'add' | 'diagnose'>('garden');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const allPlants = usePlantStore((state) => state.plants);
  const plants = allPlants.filter(p => p.status === 'active');

  return (
    <Layout currentView={view} onViewChange={setView}>
      <UserProfileBar />

      {view === 'garden' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-4xl font-bold text-nature-900 mb-2 font-serif">Meu Jardim 🌱</h1>
              <p className="text-nature-600 text-lg">Seu santuário particular.</p>
            </div>
            <button
              onClick={() => setView('add')}
              className="bg-nature-600 hover:bg-nature-700 text-white px-5 py-3 rounded-organic flex items-center gap-2 font-medium transition-all shadow-lg shadow-nature-600/20 active:scale-95"
            >
              <Plus className="w-5 h-5" />
              Nova Planta
            </button>
          </div>

          {plants.length === 0 ? (
            <div className="bg-white p-16 rounded-organic shadow-sm border border-nature-100 text-center flex flex-col items-center bg-paper-texture">
              <div className="w-24 h-24 bg-nature-50 rounded-full flex items-center justify-center mb-6 border-2 border-nature-100 animate-pulse">
                <Sprout className="w-10 h-10 text-nature-500" />
              </div>
              <h3 className="text-2xl font-bold text-nature-900 mb-3 font-serif">Seu jardim está esperando</h3>
              <p className="text-nature-600 max-w-md mx-auto mb-8 text-lg">Cadastre sua primeira planta para receber lembretes inteligentes e diagnósticos.</p>
              <button
                onClick={() => setView('add')}
                className="bg-nature-500 hover:bg-nature-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-nature-500/30 text-lg"
              >
                Adicionar Primeira Planta
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plants.map(plant => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  onClick={() => setSelectedPlant(plant)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {view === 'add' && (
        <div className="max-w-4xl mx-auto pt-4 animate-in slide-in-from-bottom-8 duration-500">
          <AddPlantForm onClose={() => setView('garden')} />
        </div>
      )}

      {view === 'diagnose' && (
        <div className="max-w-4xl mx-auto pt-6 animate-in slide-in-from-bottom-8 duration-500">
          <DiagnosisTool />
        </div>
      )}

      {selectedPlant && (
        <PlantDetails plant={selectedPlant} onClose={() => setSelectedPlant(null)} />
      )}
    </Layout>
  );
}

export default App;
