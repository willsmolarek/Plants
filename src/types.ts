export interface Plant {
    id: string;
    name: {
        common: string;
        scientific?: string;
        nickname?: string;
    };
    image: {
        uri: string;
        lastUpdated: Date;
    };
    acquisition: {
        date: Date;
        source?: string;
    };
    location: 'indoor' | 'outdoor' | 'greenhouse';

    requirements: {
        water: {
            frequencyDays: number;
            seasonality: {
                winterModifier: number;
            };
        };
        light: {
            type: 'low' | 'indirect' | 'direct';
            luxOptimalRange?: [number, number];
        };
        humidity: {
            minPercentage: number;
        };
        soil: {
            description: string;
        };
    };

    health: {
        status: 'healthy' | 'struggling' | 'critical';
        latestDiagnosis?: string;
    };

    attributes: {
        isPetFriendly: boolean;
        isAirPurifying?: boolean;
        isMedicinal?: boolean;
    };

    // Phase 3: Expanded Details
    details: {
        rarity: number; // 1-100
        mysticalProperties?: string;
        culinaryUses?: string;
        curiosities: string[];
    };

    // Phase 4: Lifecycle
    status: 'active' | 'sold' | 'gifted' | 'dead';
    archivedDate?: Date;
}

export interface CareLog {
    id: string;
    plantId: string;
    timestamp: Date;
    type: 'water' | 'fertilize' | 'prune' | 'pest-treat' | 'repot';
    notes?: string;
    symptomsObserved?: string[];
}

export interface UserProfile {
    level: number;
    xp: number;
    totalPlants: number;
    title: string;

    // Phase 4: Personalization
    name: string;
    avatarUri?: string;
    role: 'Mãe de Planta' | 'Pai de Planta' | 'Jardineiro(a)' | 'Druida';
    age?: number;
}
