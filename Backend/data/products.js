const products = [
    {
        id: 1,
        title: "iPhone 15 Pro",
        description: "Latest Apple smartphone with A17 chip",
        price: 129999,
        discountPrice: 119999,
        brand: "Apple",
        ratings: 4.8,
        createdBy: "Admin",
        category: "Mobiles",
    },
    {
        id: 2,
        title: "Samsung Galaxy S25",
        description: "Flagship Samsung smartphone",
        price: 99999,
        discountPrice: 92999,
        brand: "Samsung",
        ratings: 4.7,
        createdBy: "Admin",
        category: "Mobiles",
    },
    {
        id: 3,
        title: "OnePlus 13",
        description: "Fast and smooth Android phone",
        price: 69999,
        discountPrice: 64999,
        brand: "OnePlus",
        ratings: 4.6,
        createdBy: "Admin",
        category: "Mobiles",
    },
];

// Generate remaining products dynamically
for (let i = 4; i <= 50; i++) {
    products.push({
        id: i,
        title: `Product ${i}`,
        description: `Description for product ${i}`,
        price: 1000 + i * 100,
        discountPrice: 900 + i * 90,
        brand: ["Nike", "Puma", "Sony", "HP", "Dell"][i % 5],
        ratings: (3 + (i % 3) + 0.5).toFixed(1),
        createdBy: "Admin",
        category: ["Fashion", "Electronics", "Shoes", "Laptop"][i % 4],
    });
}

export default products;