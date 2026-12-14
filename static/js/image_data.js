
const imageLayout = [

    // ==========================================
    // DARK IMPERIUM
    // ==========================================

    {
        id: "dark-imperium-1",
        connections: ["dark-imperium-2"],
        x: 5500,
        y: 3950,
        width: 500,
        height: 800
    },
    {
        id: "dark-imperium-2",
        connections: ["dark-imperium-3"],
        x: 4500,
        y: 3950,
        width: 500,
        height: 800
    },
    {
        id: "dark-imperium-3",
        connections: ["great-work"],
        x: 3500,
        y: 3950,
        width: 500,
        height: 800
    },


    // ==========================================
    // CRUSADE OF VENGEANCE
    // ==========================================

    {
        id: "crusade-of-vengeance-1",
        connections: ["last-whiteshield"],
        x: 5500,
        y: 500,
        width: 500,
        height: 800
    },
    {
        id: "crusade-of-vengeance-2",
        connections: ["regents-shadow"],
        x: 4500,
        y: 1650,
        width: 500,
        height: 800
    },
    {
        id: "crusade-of-vengeance-3",
        connections: ["dark-city"],
        x: 1500,
        y: 1650,
        width: 500,
        height: 800
    },


    // ==========================================
    // DAWN OF FIRE
    // ==========================================

    {
        id: "throne-of-light",
        connections: ["iron-kingdom"],
        x: 500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "iron-kingdom",
        connections: ["martyrs-tomb"],
        x: 1500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "martyrs-tomb",
        connections: ["sea-of-souls"],
        x: 2500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "sea-of-souls",
        connections: ["indomitus"],
        x: 3500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "hand-of-abaddon",
        connections: ["master-of-the-maelstrom"],
        x: 5500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "silent-king",
        connections: ["dark-imperium-1"],
        x: 6500,
        y: 3950,
        width: 500,
        height: 800
    },

    // ==========================================
    // VAULTS OF TERRA
    // ==========================================

    {
        id: "the-carrion-throne",
        connections: ["fall-of-cadia"],
        x: 500,
        y: 500,
        width: 500,
        height: 800
    },
    {
        id: "hollowed-mountain",
        connections: ["emperors-legion"],
        x: 2500,
        y: 500,
        width: 500,
        height: 800
    },
    {
        id: "dark-city",
        connections: ["throne-of-light"],
        x: 500,
        y: 1650,
        width: 500,
        height: 800
    },


    // ==========================================
    // WATCHERS OF THE THRONE
    // ==========================================

    {
        id: "emperors-legion",
        connections: ["lords-of-silence"],
        x: 3500,
        y: 500,
        width: 500,
        height: 800
    },
    {
        id: "regents-shadow",
        connections: ["heretic-saint"],
        x: 3500,
        y: 1650,
        width: 500,
        height: 800
    },

    // ==========================================
    // MISC
    // ==========================================

    {
        id: "fall-of-cadia",
        connections: ["hollowed-mountain"],
        x: 1500,
        y: 500,
        width: 500,
        height: 800
    },

    {
        id: "lords-of-silence",
        connections: ["crusade-of-vengeance-1"],
        x: 4500,
        y: 500,
        width: 500,
        height: 800
    },

    {
        id: "knights-of-macragge",
        connections: ["void-king"],
        x: 6500,
        y: 1650,
        width: 500,
        height: 800
    },

    {
        id: "void-king",
        connections: ["crusade-of-vengeance-2"],
        x: 5500,
        y: 1650,
        width: 500,
        height: 800
    },

    {
        id: "indomitus",
        connections: ["hand-of-abaddon"],
        x: 4500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "genefather",
        connections: ["dev-of-baal"],
        x: 1500,
        y: 3950,
        width: 500,
        height: 800
    },

    {
        id: "dev-of-baal",
        connections: ["THE-LION"],
        x: 500,
        y: 3950,
        width: 500,
        height: 800
    },

    // ==========================================
    // CHARACTERS
    // ==========================================

    {
        id: "last-whiteshield",
        connections: ["knights-of-macragge"],
        x: 6500,
        y: 500,
        width: 500,
        height: 800
    },

    {
        id: "heretic-saint",
        connections: ["crusade-of-vengeance-3"],
        x: 2500,
        y: 1650,
        width: 500,
        height: 800
    },

    {
        id: "master-of-the-maelstrom",
        connections: ["silent-king"],
        x: 6500,
        y: 2800,
        width: 500,
        height: 800
    },

    {
        id: "great-work",
        connections: ["genefather"],
        x: 2500,
        y: 3950,
        width: 500,
        height: 800
    },

    {
        id: "THE-LION",
        connections: [],
        x: 500,
        y: 5100,
        width: 500,
        height: 800
    }
];


// ==========================================
// GENERATE IMAGE DATA FROM DATABASE
// ==========================================

const images = imageLayout.map(layout => {
    const dbImage = databaseImages.find(image => image.id === layout.id);

    if (!dbImage) {
        console.error("Image not found in database:", layout.id);
        return null;
    }

    return {
        ...layout,
        src: dbImage.src,
        type: [dbImage.category.toLowerCase()],
        info: {
            title: dbImage.title,
            description: dbImage.brief_description,
            published: dbImage.date,
            author: dbImage.author
        }
    };
}).filter(image => image !== null);