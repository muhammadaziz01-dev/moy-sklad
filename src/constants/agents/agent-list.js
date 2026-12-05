import Admin from "@/assets/agents/admin.png";
import AgentImg from "@/assets/agents/agent-img.png";


///  sklad adir data agent status
// const agents = [
//     // {
//     //     id:1,
//     //     name:"Мухаммадазиз",
//     //     fulName: "Акбаров Мухаммадазиз",
//     //     img: Admin ,
//     //     phone: "+996 999 142 444",
//     //     phoneUrl : "tel:+996999142444",
//     //     region : "Ош",
//     //     currency:"сом",
//     //     monthlySales: 0,
//     //     monthlyCollected: 0,
//     //     totalDebt: 0,
//     //     rol: "admin"
//     // },
//     {
//         id:"Нодирбек",
//         name:"Нодирбек",
//         fulName: "Нодирбек Кадиржан угли",
//         img: AgentImg ,
//         phone: "+996 553 010 675",
//         phoneUrl : "tel:+996553010675",
//         region : "Джалал-Абад , Ноокат",
//         currency:"сом",
//         monthlySales: 0,
//         monthlyCollected: 0,
//         totalDebt: 0,
//         rol: "agent"
//     },
//     {
//         id:"Али",
//         name:"Али",
//         fulName: "Арипов Али",
//         img: AgentImg ,
//         phone: "+996 557 588 831",
//         phoneUrl : "tel:+996557588831",
//         region : "Озгон , Кара-Суу",
//         currency:"сом",
//         monthlySales: 15087520,
//         monthlyCollected: 8214520,
//         totalDebt: 7200000,
//         rol: "agent"
//     },
//     {
//         id:"Вохиджон",
//         name:"Вохиджон",
//         fulName: "Вохиджон  Арипов",
//         img: AgentImg ,
//         phone: "+996 700 292 906",
//         phoneUrl : "tel:+996700292906",
//         region : "Ош",
//         currency:"сом",
//         monthlySales: 2450500,
//         monthlyCollected: 1450000,
//         totalDebt: 1500500,
//         rol: "agent"
//     },
//     {
//         id:"Умиджон",
//         name:"Умиджон",
//         fulName: "Умиджон Мамажанов",
//         img: AgentImg ,
//         phone: "+996 557 110 046",
//         phoneUrl : "tel:+996557110046",
//         region : "Кызыл-Кия , Кадамжай",
//         currency:"сом",
//         monthlySales: 0,
//         monthlyCollected: 0,
//         totalDebt: 0,
//         rol: "agent"
//     },
//     {
//         id:"Зухриддин",
//         name:"Зухриддин",
//         fulName: "Зухриддин Маҳаммаджанов",
//         img: AgentImg ,
//         phone: "+996 708 161 023",
//         phoneUrl : "tel:+996708161023",
//         region : "Ош , Араван",
//         currency:"сом",
//         monthlySales: 0,
//         monthlyCollected: 0,
//         totalDebt: 0,
//         rol: "agent"
//     },
//     {
//         id:"Шерзодбек",
//         name:"Шерзодбек",
//         fulName: "Турсунов Шерзодбек",
//         img: AgentImg ,
//         phone: "+996 558 745 858",
//         phoneUrl : "tel:+996558745858",
//         region : "Ош",
//         currency:"сом",
//         monthlySales: 0,
//         monthlyCollected: 0,
//         totalDebt: 0,
//         rol: "manager"
//     },
//     // {
//     //     id:8,
//     //     name:"Козимжон",
//     //     fulName: "Козимжон Алимов",
//     //     img: AgentImg ,
//     //     phone: "+996 551 220 186",
//     //     phoneUrl : "tel:+996551220186",
//     //     region : "Ош",
//     //     currency:"сом",
//     //     monthlySales: 450500,
//     //     monthlyCollected: 450000,
//     //     totalDebt: 100500,
//     //     rol: "agent"
//     // },
//     // {
//     //     id:9,
//     //     name:"Хабибуллох",
//     //     fulName: "Хабибуллох",
//     //     img: AgentImg ,
//     //     phone: "+996 550 371 792",
//     //     phoneUrl : "tel:+996550371792",
//     //     region : "Ош",
//     //     currency:"сом",
//     //     monthlySales: 3450500,
//     //     monthlyCollected: 1450000,
//     //     totalDebt: 2500500,
//     //     rol: "agent"
//     // },
//     {
//         id:"Бахтиёр",
//         name:"Бахтиёр",
//         fulName: "Бахтиёр ака(Джалал-Абад)",
//         img: AgentImg ,
//         phone: "+996 550 371 792",
//         phoneUrl : "tel:+996550371792",
//         region : "Джалал-Абад",
//         currency:"сом",
//         monthlySales: 3450500,
//         monthlyCollected: 2450000,
//         totalDebt: 1500500,
//         rol: "agent"
//     },
//     {
//         id:"Сойибжон",
//         name:"Сойибжон",
//         fulName: "Сойибжон ака(Джалал-Абад)",
//         img: AgentImg ,
//         phone: "+996 550 371 792",
//         phoneUrl : "tel:+996550371792",
//         region : "Джалал-Абад",
//         currency:"сом",
//         monthlySales: 2450500,
//         monthlyCollected: 2450000,
//         totalDebt: 200000,
//         rol: "agent"
//     },
//     {
//         id:"Холмухаммад",
//         name:"Холмухаммад",
//         fulName: "Холмухаммад ака",
//         img: AgentImg ,
//         phone: "+996 550 434 510",
//         phoneUrl : "tel:+996550434510",
//         region : "Кыргызстан",
//         currency:"сом",
//         monthlySales: 707000,
//         monthlyCollected: 0,
//         totalDebt: 707000,
//         rol: "manager"
//     },
//     {
//         id:"Перемещение",
//         name:"Перемещение",
//         fulName: "Перемещение cклад ",
//         img: AgentImg ,
//         phone: "",
//         phoneUrl : "",
//         region : "Склад каленин колхоз",
//         currency:"сом",
//         monthlySales: 21518865,
//         monthlyCollected: 0,
//         totalDebt: 21518865,
//         rol: "agent"
//     },


// ]


// const sortAgentsByDebt = (agents) => {
//     return [...agents].sort((a, b) => b.totalDebt - a.totalDebt);
// };


// export const dataAgents = sortAgentsByDebt(agents)


export const usersData = [
    {
        id:"Muhammadaziz",
        name:"Muhammadaziz",
        rol: "admin",
        password:"57163363",
    },
    {
        id:"Нодирбек",
        name:"Нодирбек",
        rol: "agent",
        password: "010675",
    },
    {
        id:"Али",
        name:"Али",
        password : "588831",
        rol: "agent"
    },
    {
        id:"Умиджон",
        name:"Умиджон",
        password : "110046",
        rol: "agent"
    },
    {
        id:"Зухриддин",
        name:"Зухриддин",
        password : "161023",
        rol: "agent"
    },
    {
        id:"Шерзодбек",
        name:"Шерзодбек",
        password : "745858",
        rol: "agent"
    },
    {
        id:"Козимжон",
        name:"Козимжон",
        password : "220186",
        rol: "agent"
    },
    {
        id:"Хабибуллох",
        name:"Хабибуллох",
        password : "371792",
        rol: "agent"
    },
    {
        id:"Холмухаммад",
        name:"Холмухаммад",
        password : "434510",
        rol: "boss"
    },
    {
        id:"Asadulloh",
        name:"Asadulloh",
        password : "121212",
        rol: "worker-sklad2"
    },
    {
        id:"Azizbek",
        name:"Azizbek",
        password : "571633",
        rol: "worker-sklad-adir"
    },


]