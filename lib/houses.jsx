export const houses = [
    {
        id: 1,
        title: "Cozy Studio in City Center",
        type: "Studio",
        address: "12 Shevchenka St, Uzhhorod",
        price: 350,
        rooms: 1,
        description: "Bright, fully furnished studio with Wi-Fi, all utilities, and parking included. Great location near shops and public transport.",
        isAvailable: true,
    },
    {
        id: 2,
        title: "Spacious Family House",
        type: "House",
        address: "5 Lesi Ukrainky Ave, Uzhhorod",
        price: 700,
        rooms: 4,
        description: "Large house with a private garden, garage, and modern kitchen. Perfect for families. Quiet neighborhood.",
        isAvailable: true,
    },
    {
        id: 3,
        title: "Modern 2-Room Apartment",
        type: "Apartment",
        address: "88 Nezalezhnosti Blvd, Uzhhorod",
        price: 480,
        rooms: 2,
        description: "Renovated apartment on the 5th floor with a great city view and brand new appliances.",
        isAvailable: false,
    },
    {
        id: 4,
        title: "Luxury Villa with Pool",
        type: "Villa",
        address: "3 Prykarpatska St, Uzhhorod",
        price: 1500,
        rooms: 6,
        description: "Stunning villa with a private pool, home cinema, and landscaped garden. The ultimate luxury rental.",
        isAvailable: true,
    },
    {
        id: 5,
        title: "Budget Studio near University",
        type: "Studio",
        address: "21 Universytetska St, Uzhhorod",
        price: 220,
        rooms: 1,
        description: "Affordable and clean studio, ideal for students. All utilities included. 5-minute walk to the university.",
        isAvailable: true,
    },
    {
        id: 6,
        title: "Quiet Suburban House",
        type: "House",
        address: "7 Lisova St, Uzhhorod",
        price: 600,
        rooms: 3,
        description: "Peaceful house on a quiet street with a large backyard and two full bathrooms.",
        isAvailable: false,
    },
    {
        id: 7,
        title: "Central 3-Room Apartment",
        type: "Apartment",
        address: "14 Koriatovycha Sq, Uzhhorod",
        price: 550,
        rooms: 3,
        description: "Bright and spacious apartment in the heart of the city, near shops, cafes, and transport.",
        isAvailable: true,
    },
    {
        id: 8,
        title: "Countryside Villa",
        type: "Villa",
        address: "2 Sadova St, Nevytske",
        price: 1100,
        rooms: 5,
        description: "Charming villa surrounded by nature, with a terrace, BBQ area, and mountain views.",
        isAvailable: true,
    },
];

// Helper: find a single house by ID
export function getHouseById(id) {
    return houses.find((house) => house.id === Number(id));
}

// Helper: get unique property types for filter buttons
export function getTypes() {
    return ["All", ...new Set(houses.map((h) => h.type))];
}