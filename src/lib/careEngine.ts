import { addDays, differenceInDays } from 'date-fns';
import type { Plant, CareLog } from '../types';

interface CareSchedule {
    nextWaterDate: Date;
    daysOverdue: number;
    isToday: boolean;
}

export const calculateNextWater = (plant: Plant, lastLog?: CareLog): CareSchedule => {
    // Base frequency
    let frequency = plant.requirements.water.frequencyDays;

    // Seasonality modifier
    const currentMonth = new Date().getMonth(); // 0-11
    const isWinter = currentMonth >= 5 && currentMonth <= 7; // June, July, August

    if (isWinter && plant.requirements.water.seasonality.winterModifier) {
        frequency = Math.round(frequency * plant.requirements.water.seasonality.winterModifier);
    }

    // Acquisition date as fallback reference
    const lastWaterDate = lastLog?.timestamp ? new Date(lastLog.timestamp) : new Date(plant.acquisition.date);

    const nextDate = addDays(lastWaterDate, frequency);
    const overdue = differenceInDays(new Date(), nextDate);

    return {
        nextWaterDate: nextDate,
        daysOverdue: overdue,
        isToday: overdue === 0
    };
};
