import AgentImg from "@/assets/agents/agent-img.png";

// Sklad agent data

export const MONTHS = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export const MONTHS_SHORT = [
    "Янв", "Фев", "Мар", "Апр", "Май", "Июн",
    "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек",
];

const agents = [
    // Nodirbek
    {
        id: "Нодирбек",
        name: "Нодирбек",
        fulName: "Нодирбек Кадиржан угли",
        img: AgentImg,
        phone: "+996 553 010 675",
        phoneUrl: "tel:+996553010675",
        region: "Джалал-Абад , Ноокат",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Ali
    {
        id: "Али",
        name: "Али",
        fulName: "Арипов Али",
        img: AgentImg,
        phone: "+996 557 588 831",
        phoneUrl: "tel:+996557588831",
        region: "Озгон , Кара-Суу",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Vohidjon
    {
        id: "Вохиджон",
        name: "Вохиджон",
        fulName: "Вохиджон  Арипов",
        img: AgentImg,
        phone: "+996 700 292 906",
        phoneUrl: "tel:+996700292906",
        region: "Ош",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Umidjon
    {
        id: "Умиджон",
        name: "Умиджон",
        fulName: "Умиджон Мамажанов",
        img: AgentImg,
        phone: "+996 557 110 046",
        phoneUrl: "tel:+996557110046",
        region: "Кызыл-Кия , Кадамжай",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Zuxriddin
    {
        id: "Зухриддин",
        name: "Зухриддин",
        fulName: "Зухриддин Маҳаммаджанов",
        img: AgentImg,
        phone: "+996 708 161 023",
        phoneUrl: "tel:+996708161023",
        region: "Ош , Араван",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Sherzodbek
    {
        id: "Шерзодбек",
        name: "Шерзодбек",
        fulName: "Турсунов Шерзодбек",
        img: AgentImg,
        phone: "+996 558 745 858",
        phoneUrl: "tel:+996558745858",
        region: "Ош",
        currency: "сом",
        totalDebt: 0,
        rol: "manager",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Bahtiyor aka
    {
        id: "Бахтиёр",
        name: "Бахтиёр",
        fulName: "Бахтиёр ака(Джалал-Абад)",
        img: AgentImg,
        phone: "+996 550 371 792",
        phoneUrl: "tel:+996550371792",
        region: "Джалал-Абад",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Soyibjon aka
    {
        id: "Сойибжон",
        name: "Сойибжон",
        fulName: "Сойибжон ака(Джалал-Абад)",
        img: AgentImg,
        phone: "+996 550 371 792",
        phoneUrl: "tel:+996550371792",
        region: "Джалал-Абад",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Holmuhammad aka
    {
        id: "Холмухаммад",
        name: "Холмухаммад",
        fulName: "Холмухаммад ака",
        img: AgentImg,
        phone: "+996 550 434 510",
        phoneUrl: "tel:+996550434510",
        region: "Кыргызстан",
        currency: "сом",
        totalDebt: 0,
        rol: "manager",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },

    // Cklad kalelin kalhoz
    {
        id: "Перемещение",
        name: "Перемещение",
        fulName: "Перемещение cклад ",
        img: AgentImg,
        phone: "",
        phoneUrl: "",
        region: "Склад каленин колхоз",
        currency: "сом",
        totalDebt: 0,
        rol: "agent",
        volume: {
            2026: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
            2027: {
                sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                collected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            },
        },
    },
];

// ─── Helpers ──────────────────────────────────────────────

/**
 * Agentning tanlangan davr bo'yicha savdo/yig'ilgan summasi.
 * month === "all" → butun yil yig'indisi, aks holda 0..11 oy indeksi.
 * field: "sales" | "collected"
 */
export const getVolume = (agent, year, month, field = "sales") => {
    const arr = agent.volume?.[year]?.[field] || [];

    if (month === "all") {
        return arr.reduce((s, v) => s + (v || 0), 0);
    }

    return arr[month] || 0;
};

/** Data ichidagi barcha yillar (kamayish tartibida) — filtr uchun */
export const getYears = (list) => {
    const set = new Set();

    list.forEach((a) =>
        Object.keys(a.volume || {}).forEach((y) => set.add(Number(y)))
    );

    return [...set].sort((a, b) => b - a);
};

const sortAgentsByDebt = (agents) => {
    return [...agents].sort((a, b) => b.totalDebt - a.totalDebt);
};

export const dataAgentsSkladAdir = sortAgentsByDebt(agents);