// Data menu makanan & minuman
export const FOOD_ITEMS = [
    {
        id: 'popcorn-s',
        name: 'Popcorn Small',
        description: 'Caramel / Butter',
        price: 20000,
        emoji: '🍿',
        category: 'food',
    },
    {
        id: 'popcorn-l',
        name: 'Popcorn Large',
        description: 'Caramel / Butter / Cheese',
        price: 35000,
        emoji: '🍿',
        category: 'food',
    },
    {
        id: 'nachos',
        name: 'Nachos & Cheese',
        description: 'Tortilla chips + cheese dip',
        price: 25000,
        emoji: '🧀',
        category: 'food',
    },
    {
        id: 'hotdog',
        name: 'Hotdog Classic',
        description: 'Sosis sapi + saus spesial',
        price: 22000,
        emoji: '🌭',
        category: 'food',
    },
    {
        id: 'cola',
        name: 'Cola',
        description: 'Regular / Zero Sugar',
        price: 15000,
        emoji: '🥤',
        category: 'drink',
    },
    {
        id: 'ice-tea',
        name: 'Ice Lemon Tea',
        description: 'Segar dan dingin',
        price: 12000,
        emoji: '🧊',
        category: 'drink',
    },
    {
        id: 'mineral',
        name: 'Air Mineral',
        description: '600ml',
        price: 8000,
        emoji: '💧',
        category: 'drink',
    },
    {
        id: 'combo',
        name: 'Combo Hemat',
        description: 'Popcorn L + 2 Cola',
        price: 55000,
        emoji: '🎉',
        category: 'combo',
    },
];

// Valid Kupon Diskon
export const VALID_COUPONS = {
    DISKON10: { type: 'percent', value: 10, label: '10%' },
    DISKON20: { type: 'percent', value: 20, label: '20%' },
    HEMAT5K: { type: 'fixed', value: 5000, label: 'Rp 5.000' },
    HEMAT10K: { type: 'fixed', value: 10000, label: 'Rp 10.000' },
    BIOSKOPRAMA: { type: 'percent', value: 15, label: '15%' },
};
