import { usePlantStore } from '../store/usePlantStore';
import { Trophy } from 'lucide-react';

export const UserProfileBar = () => {
    const user = usePlantStore(state => state.user);

    // Calc progress to next level
    const currentLevelBaseXp = 50 * Math.pow(user.level - 1, 2);
    const nextLevelXp = 50 * Math.pow(user.level, 2);
    const progress = Math.min(100, Math.max(0, ((user.xp - currentLevelBaseXp) / (nextLevelXp - currentLevelBaseXp)) * 100));

    return (
        <div className="bg-white/80 backdrop-blur-sm border border-nature-200 rounded-2xl p-4 flex items-center gap-4 shadow-sm mb-6 max-w-lg mx-auto md:mx-0">
            <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-nature-400 to-nature-600 flex items-center justify-center text-white font-bold text-2xl shadow-inner border-4 border-nature-100">
                    {user.level}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-amber-400 text-amber-900 text-xs font-bold px-1.5 py-0.5 rounded-full border border-white">
                    LVL
                </div>
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-end mb-1">
                    <div>
                        <h3 className="font-serif font-bold text-nature-900 text-lg leading-none">{user.title}</h3>
                        <p className="text-xs text-nature-500 font-medium flex items-center gap-1 mt-1">
                            <Trophy className="w-3 h-3 text-amber-500" /> {user.xp} XP Total
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="text-xs text-nature-400 font-medium">{Math.floor(progress)}% para Lvl {user.level + 1}</span>
                    </div>
                </div>

                <div className="h-3 w-full bg-nature-100 rounded-full overflow-hidden shadow-inner">
                    <div
                        className="h-full bg-gradient-to-r from-nature-400 to-nature-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
};
