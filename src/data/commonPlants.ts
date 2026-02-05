// Omit Plant import as we are defining PlantTemplate locally for now
export interface PlantTemplate {
    commonName: string;
    scientificName: string;
    // defaultImage is deprecated/unused now but kept for compatibility if needed, though we will ignore it.
    defaultImage: string;
    emoji: string; // New field for UI icons
    care: {
        watering: { frequencyDays: number; description: string };
        light: { type: 'low' | 'indirect' | 'direct'; description: string };
        humidity: { minPercentage: number; description: string };
    };
    properties: {
        petFriendly: boolean;
        medicinal?: boolean;
        ornamental: boolean;
    };
    details: {
        rarity: number; // 1-100
        mysticalProperties?: string;
        culinaryUses?: string;
        curiosities: string[];
    };
}

export const commonPlants: PlantTemplate[] = [
    {
        commonName: "Espada de São Jorge",
        scientificName: "Dracaena trifasciata",
        defaultImage: "",
        emoji: "⚔️",
        care: {
            watering: { frequencyDays: 14, description: "Deixe secar completamente. Odeia excesso de água." },
            light: { type: 'indirect', description: "Altamente adaptável; sobrevive em luz baixa ou sol pleno." },
            humidity: { minPercentage: 30, description: "Resistente ao ar seco." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 5,
            mysticalProperties: "A Lança do Guerreiro. Corta inveja e mau-olhado. Serve como proteção espiritual na entrada da casa.",
            curiosities: ["Libera oxigênio à noite.", "Era usada para fazer cordas de arco devido às suas fibras."]
        }
    },
    {
        commonName: "Jiboia",
        scientificName: "Epipremnum aureum",
        defaultImage: "",
        emoji: "🌿",
        care: {
            watering: { frequencyDays: 7, description: "Regue quando os primeiros centímetros de solo estiverem secos." },
            light: { type: 'indirect', description: "Luz filtrada é ideal. Muita sombra faz as folhas perderem o brilho." },
            humidity: { minPercentage: 40, description: "Gosta de umidade, mas tolera ambientes comuns." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 10,
            mysticalProperties: "Guardiã da Transformação. Transforma energia estagnada em fluxo vital.",
            curiosities: ["Conhecida como 'Hera do Diabo' por ser quase impossível de matar.", "Excelente purificadora de ar."]
        }
    },
    {
        commonName: "Zamioculca",
        scientificName: "Zamioculcas zamiifolia",
        defaultImage: "",
        emoji: "💰",
        care: {
            watering: { frequencyDays: 14, description: "Regue pouco. Ela armazena água em batatas (rizomas) sob a terra." },
            light: { type: 'low', description: "Rainha dos ambientes escuros e escritórios." },
            humidity: { minPercentage: 30, description: "Muito resistente a ambientes secos." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 20,
            mysticalProperties: "Planta da Fortuna. Suas folhas verdes e brilhantes atraem prosperidade e estabilidade financeira.",
            curiosities: ["Cresce devagar mas é extremamente duradoura.", "Surgiu comercialmente apenas nos anos 90."]
        }
    },
    {
        commonName: "Lírio da Paz",
        scientificName: "Spathiphyllum wallisii",
        defaultImage: "",
        emoji: "🏳️",
        care: {
            watering: { frequencyDays: 5, description: "Mantenha o solo úmido. Ela 'desmaia' visivelmente quando está com sede." },
            light: { type: 'indirect', description: "Sombra clara é o ponto ideal." },
            humidity: { minPercentage: 50, description: "Ama borrifadas de água nas folhas." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 15,
            mysticalProperties: "Bandeira Branca. Harmoniza o ambiente e limpa ondas eletromagnéticas e mentais negativas.",
            curiosities: ["A 'flor' branca é na verdade uma folha modificada chamada bráctea.", "Ajuda a remover poluentes do ar."]
        }
    },
    {
        commonName: "Costela de Adão",
        scientificName: "Monstera deliciosa",
        defaultImage: "",
        emoji: "🍃",
        care: {
            watering: { frequencyDays: 7, description: "Regue regularmente sem encharcar as raízes." },
            light: { type: 'indirect', description: "Luz indireta brilhante para desenvolver as fendas nas folhas." },
            humidity: { minPercentage: 60, description: "Requer umidade alta para crescer bem." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 40,
            mysticalProperties: "Abundância. Seus buracos representam aberturas para o novo e conexão com a intuição.",
            culinaryUses: "Produz um fruto comestível raro, sabor de salada de frutas (apenas quando maduro).",
            curiosities: ["As fendas servem para o vento passar sem rasgar as folhas gigantes."]
        }
    },
    {
        commonName: "Hortelã",
        scientificName: "Mentha",
        defaultImage: "",
        emoji: "🍵",
        care: {
            watering: { frequencyDays: 3, description: "Gosta de solo sempre úmido. Não suporta seca prolongada." },
            light: { type: 'indirect', description: "Muita luz ou meia sombra." },
            humidity: { minPercentage: 60, description: "Prefere ambientes mais úmidos." }
        },
        properties: { petFriendly: true, medicinal: true, ornamental: false },
        details: {
            rarity: 5,
            mysticalProperties: "Frescor Mental. Acalma os pensamentos e esfria 'cabeças quentes'.",
            culinaryUses: "Chás, tempero para carnes, sucos e sobremesas.",
            curiosities: ["É invasiva; se plantada com outras plantas, ela domina o vaso todo."]
        }
    },
    {
        commonName: "Manjericão",
        scientificName: "Ocimum basilicum",
        defaultImage: "",
        emoji: "🍝",
        care: {
            watering: { frequencyDays: 2, description: "Precisa de regas diárias no calor. Bebe muita água." },
            light: { type: 'direct', description: "Sol pleno. Precisa de pelo menos 4h de sol direto." },
            humidity: { minPercentage: 50, description: "Média." }
        },
        properties: { petFriendly: true, medicinal: true, ornamental: false },
        details: {
            rarity: 5,
            mysticalProperties: "Atrai Amor e Prosperidade. Dizem que ter um manjericão na cozinha garante fartura.",
            culinaryUses: "Molho pesto, pizzas e saladas.",
            curiosities: ["Deve-se podar as flores para que as folhas continuem crescendo com sabor forte."]
        }
    },
    {
        commonName: "Alecrim",
        scientificName: "Salvia rosmarinus",
        defaultImage: "",
        emoji: "☀️",
        care: {
            watering: { frequencyDays: 10, description: "Gosta de solo mais arenoso e seco. Regue pouco." },
            light: { type: 'direct', description: "Sol direto intenso e boa ventilação." },
            humidity: { minPercentage: 30, description: "Odeia excesso de umidade." }
        },
        properties: { petFriendly: true, medicinal: true, ornamental: true },
        details: {
            rarity: 10,
            mysticalProperties: "Erva da Alegria e Memória. Ótima para foco nos estudos e afastar tristeza.",
            culinaryUses: "Batatas, carnes brancas e pães.",
            curiosities: ["Pode viver muitos anos e virar um arbusto lenhoso."]
        }
    },
    {
        commonName: "Pimenteira",
        scientificName: "Capsicum annuum",
        defaultImage: "",
        emoji: "🌶️",
        care: {
            watering: { frequencyDays: 2, description: "Mantenha o solo úmido mas nunca encharcado." },
            light: { type: 'direct', description: "Muito sol para os frutos ficarem ardidos." },
            humidity: { minPercentage: 50, description: "Média." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 5,
            mysticalProperties: "Fogo Protetor. Absorve energias negativas pesadas (o famoso 'olho gordo').",
            culinaryUses: "Molhos, temperos e conservas.",
            curiosities: ["Se a planta secar do nada, dizem que ela cumpriu seu papel de proteger a casa."]
        }
    },
    {
        commonName: "Samambaia Americana",
        scientificName: "Nephrolepis exaltata",
        defaultImage: "",
        emoji: "🌿",
        care: {
            watering: { frequencyDays: 3, description: "Mantenha o solo sempre úmido. Nunca deixe o torrão secar." },
            light: { type: 'indirect', description: "Luz difusa. O sol direto queima suas folhas delicadas." },
            humidity: { minPercentage: 70, description: "Ama umidade alta. Use borrifador." }
        },
        properties: { petFriendly: true, ornamental: true },
        details: {
            rarity: 10,
            mysticalProperties: "Filtro de Sonhos. Suas folhas limpam a aura de quem passa por baixo delas.",
            curiosities: ["São plantas pré-históricas que não produzem sementes, mas esporos."]
        }
    },
    {
        commonName: "Comigo-Ninguém-Pode",
        scientificName: "Dieffenbachia seguine",
        defaultImage: "",
        emoji: "🚫",
        care: {
            watering: { frequencyDays: 7, description: "Mantenha o solo levemente úmido." },
            light: { type: 'indirect', description: "Gosta de sombra clara. Luz direta queima as folhas." },
            humidity: { minPercentage: 60, description: "Gosta de ambientes úmidos." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 15,
            mysticalProperties: "Escudo Absoluto. Cria uma barreira contra invasões energéticas.",
            curiosities: ["Extremamente tóxica. O nome avisa: respeito e distância de crianças/pets."]
        }
    },
    {
        commonName: "Rosa de Pedra (Echeveria)",
        scientificName: "Echeveria elegans",
        defaultImage: "",
        emoji: "🌹",
        care: {
            watering: { frequencyDays: 14, description: "Regue apenas a terra quando estiver muito seca. Não molhe as folhas." },
            light: { type: 'direct', description: "Precisa de sol direto para manter o formato de roseta." },
            humidity: { minPercentage: 20, description: "Prefere ar seco." }
        },
        properties: { petFriendly: true, ornamental: true },
        details: {
            rarity: 15,
            mysticalProperties: "Mandala Viva. Traz foco, organização mental e centramento.",
            curiosities: ["Possui uma cera protetora (pruína) que funciona como protetor solar."]
        }
    },
    {
        commonName: "Antúrio",
        scientificName: "Anthurium andraeanum",
        defaultImage: "",
        emoji: "❤️",
        care: {
            watering: { frequencyDays: 5, description: "Solo úmido. Borrifar água ajuda a manter o brilho." },
            light: { type: 'indirect', description: "Luz difusa. Muita luz faz a 'flor' durar mais." },
            humidity: { minPercentage: 70, description: "Requer umidade alta para não queimar as pontas." }
        },
        properties: { petFriendly: false, ornamental: true },
        details: {
            rarity: 20,
            mysticalProperties: "Hospitalidade. Suas flores em forma de coração atraem amor e compaixão.",
            curiosities: ["A parte colorida é uma espata, uma folha que protege a flor real (espiga)."]
        }
    },
    {
        commonName: "Aloe Vera (Babosa)",
        scientificName: "Aloe barbadensis miller",
        defaultImage: "",
        emoji: "🧴",
        care: {
            watering: { frequencyDays: 15, description: "Regue o solo profundamente e espere secar totalmente." },
            light: { type: 'direct', description: "Ama sol direto. No sol, ela pode ficar levemente avermelhada." },
            humidity: { minPercentage: 20, description: "Muito tolerante ao ar seco." }
        },
        properties: { petFriendly: false, medicinal: true, ornamental: true },
        details: {
            rarity: 5,
            mysticalProperties: "A Curandeira. Símbolo de regeneração e beleza eterna.",
            curiosities: ["O gel interno é um potente cicatrizante e hidratante."]
        }
    },
    {
        commonName: "Cacto (Mandacaru)",
        scientificName: "Cereus jamacaru",
        defaultImage: "",
        emoji: "🌵",
        care: {
            watering: { frequencyDays: 21, description: "Regue raramente. No inverno, pode ficar meses sem água." },
            light: { type: 'direct', description: "Sol pleno e intenso." },
            humidity: { minPercentage: 10, description: "Adaptado a climas áridos." }
        },
        properties: { petFriendly: true, ornamental: true },
        details: {
            rarity: 10,
            mysticalProperties: "Guardião da Resiliência. Ensina a sobreviver e florescer em condições difíceis.",
            curiosities: ["Suas flores costumam abrir apenas à noite e duram poucas horas."]
        }
    }
];
