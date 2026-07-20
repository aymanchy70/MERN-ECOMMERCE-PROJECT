"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const Category_1 = __importDefault(require("../models/Category"));
const Product_1 = __importDefault(require("../models/Product"));
async function main() {
    await mongoose_1.default.connect(process.env.MONGO_URI || "mongodb://localhost:27017/scentlux_db");
    await Category_1.default.deleteMany({});
    await Product_1.default.deleteMany({});
    const categories = await Category_1.default.insertMany([
        {
            name: "Floral Perfumes",
            description: "Rose, jasmine, peony and soft floral compositions.",
            slug: "floral-perfumes",
            image: "https://placehold.co/400x400?text=Floral",
        },
        {
            name: "Woody Perfumes",
            description: "Sandalwood, cedar and vetiver dominant signatures.",
            slug: "woody-perfumes",
            image: "https://placehold.co/400x400?text=Woody",
        },
        {
            name: "Oriental Perfumes",
            description: "Amber, spices and warm resin rich blends.",
            slug: "oriental-perfumes",
            image: "https://placehold.co/400x400?text=Oriental",
        },
        {
            name: "Fresh and Citrus",
            description: "Clean, airy and citrus driven daytime scents.",
            slug: "fresh-citrus",
            image: "https://placehold.co/400x400?text=Fresh",
        },
        {
            name: "Unisex Collection",
            description: "Balanced perfumes crafted for all preferences.",
            slug: "unisex-collection",
            image: "https://placehold.co/400x400?text=Unisex",
        },
        {
            name: "Gift Sets",
            description: "Perfume bundles and curated sampler boxes.",
            slug: "gift-sets",
            image: "https://placehold.co/400x400?text=Gift+Sets",
        },
    ]);
    await Product_1.default.insertMany([
        {
            name: "Rose Dusk",
            description: "A romantic floral perfume opening with Turkish rose and pear, settling into soft musk and amber.",
            shortDescription: "Rose, pear and amber musk",
            price: 6400,
            discountPrice: 5490,
            category: categories[0]._id,
            brand: "ScentLux Atelier",
            stock: 42,
            isTrending: true,
            isFeatured: true,
            isNewArrival: true,
            ratings: 4.8,
            numReviews: 39,
            concentration: "Eau de Parfum",
            size: "100ml",
            notes: ["Turkish Rose", "Pear", "Peony", "White Musk", "Amber"],
            tags: ["floral", "rose", "daily", "feminine"],
            images: [
                {
                    url: "https://placehold.co/500x500/CFA6A6/FFFFFF?text=Rose+Dusk",
                    public_id: "rose_dusk",
                },
            ],
        },
        {
            name: "Cedar Veil",
            description: "A structured woody blend with cedarwood, violet leaf and smoky vetiver for a modern evening profile.",
            shortDescription: "Cedarwood and vetiver signature",
            price: 7900,
            discountPrice: 6990,
            category: categories[1]._id,
            brand: "ScentLux Atelier",
            stock: 28,
            isTrending: true,
            isFeatured: true,
            ratings: 4.7,
            numReviews: 24,
            concentration: "Eau de Parfum",
            size: "100ml",
            notes: ["Cedarwood", "Violet Leaf", "Vetiver", "Tonka Bean"],
            tags: ["woody", "vetiver", "night", "elegant"],
            images: [
                {
                    url: "https://placehold.co/500x500/8D7D6A/FFFFFF?text=Cedar+Veil",
                    public_id: "cedar_veil",
                },
            ],
        },
        {
            name: "Amber Silk",
            description: "A warm oriental perfume with saffron, amber resin and vanilla wrapped in smooth sandalwood.",
            shortDescription: "Warm amber and saffron",
            price: 9200,
            discountPrice: 8190,
            category: categories[2]._id,
            brand: "ScentLux Atelier",
            stock: 31,
            isTrending: true,
            isFeatured: true,
            ratings: 4.9,
            numReviews: 44,
            concentration: "Eau de Parfum",
            size: "100ml",
            notes: ["Saffron", "Amber Resin", "Vanilla", "Sandalwood"],
            tags: ["oriental", "amber", "luxury", "evening"],
            images: [
                {
                    url: "https://placehold.co/500x500/A1743E/FFFFFF?text=Amber+Silk",
                    public_id: "amber_silk",
                },
            ],
        },
        {
            name: "Citrus Linen",
            description: "A bright daytime scent with bergamot, lemon zest and neroli layered over clean white musk.",
            shortDescription: "Bergamot and neroli freshness",
            price: 4800,
            discountPrice: 4190,
            category: categories[3]._id,
            brand: "ScentLux Atelier",
            stock: 58,
            isTrending: true,
            isNewArrival: true,
            ratings: 4.6,
            numReviews: 57,
            concentration: "Eau de Toilette",
            size: "100ml",
            notes: ["Bergamot", "Lemon Zest", "Neroli", "White Musk"],
            tags: ["fresh", "citrus", "summer", "daily"],
            images: [
                {
                    url: "https://placehold.co/500x500/9CB7C9/FFFFFF?text=Citrus+Linen",
                    public_id: "citrus_linen",
                },
            ],
        },
        {
            name: "Velvet Oud",
            description: "Deep oud and dark rose blended with smoky incense and patchouli for a bold signature.",
            shortDescription: "Dark rose and oud blend",
            price: 11200,
            discountPrice: 9790,
            category: categories[2]._id,
            brand: "ScentLux Reserve",
            stock: 16,
            isTrending: true,
            isFeatured: true,
            ratings: 4.9,
            numReviews: 30,
            concentration: "Extrait de Parfum",
            size: "75ml",
            notes: ["Oud", "Dark Rose", "Incense", "Patchouli"],
            tags: ["oud", "bold", "oriental", "premium"],
            images: [
                {
                    url: "https://placehold.co/500x500/2B1E24/FFFFFF?text=Velvet+Oud",
                    public_id: "velvet_oud",
                },
            ],
        },
        {
            name: "Iris Mist",
            description: "An airy unisex perfume with iris, tea and soft suede for an understated elegant finish.",
            shortDescription: "Iris tea and suede accord",
            price: 6900,
            category: categories[4]._id,
            brand: "ScentLux Studio",
            stock: 33,
            isFeatured: true,
            isNewArrival: true,
            ratings: 4.7,
            numReviews: 19,
            concentration: "Eau de Parfum",
            size: "90ml",
            notes: ["Iris", "White Tea", "Suede", "Musk"],
            tags: ["unisex", "clean", "minimal", "office"],
            images: [
                {
                    url: "https://placehold.co/500x500/BFC2C7/FFFFFF?text=Iris+Mist",
                    public_id: "iris_mist",
                },
            ],
        },
        {
            name: "Scent Discovery Kit",
            description: "A curated gift box with six best selling perfume minis across floral, woody and amber profiles.",
            shortDescription: "6 perfume mini sampler set",
            price: 3600,
            discountPrice: 2990,
            category: categories[5]._id,
            brand: "ScentLux Atelier",
            stock: 64,
            isFeatured: true,
            isTrending: true,
            ratings: 4.8,
            numReviews: 72,
            concentration: "Mixed",
            size: "6x10ml",
            notes: ["Mixed Notes"],
            tags: ["gift", "sampler", "travel", "set"],
            images: [
                {
                    url: "https://placehold.co/500x500/D8B48C/FFFFFF?text=Discovery+Kit",
                    public_id: "discovery_kit",
                },
            ],
        },
        {
            name: "Neroli Dawn",
            description: "A sparkling neroli fragrance with mandarin and jasmine petals, finished with subtle cedar.",
            shortDescription: "Neroli and mandarin radiance",
            price: 5700,
            category: categories[3]._id,
            brand: "ScentLux Atelier",
            stock: 39,
            isNewArrival: true,
            ratings: 4.5,
            numReviews: 22,
            concentration: "Eau de Toilette",
            size: "100ml",
            notes: ["Neroli", "Mandarin", "Jasmine Petals", "Cedar"],
            tags: ["fresh", "bright", "daytime", "citrus"],
            images: [
                {
                    url: "https://placehold.co/500x500/F1C27D/FFFFFF?text=Neroli+Dawn",
                    public_id: "neroli_dawn",
                },
            ],
        },
        {
            name: "Noir Vanilla",
            description: "A creamy gourmand perfume with vanilla bean, cacao and espresso balanced by warm woods.",
            shortDescription: "Vanilla cacao and espresso",
            price: 7600,
            discountPrice: 6590,
            category: categories[1]._id,
            brand: "ScentLux Reserve",
            stock: 27,
            isTrending: true,
            ratings: 4.7,
            numReviews: 34,
            concentration: "Eau de Parfum",
            size: "100ml",
            notes: ["Vanilla Bean", "Cacao", "Espresso", "Warm Woods"],
            tags: ["gourmand", "vanilla", "night", "woody"],
            images: [
                {
                    url: "https://placehold.co/500x500/5C4533/FFFFFF?text=Noir+Vanilla",
                    public_id: "noir_vanilla",
                },
            ],
        },
        {
            name: "Peony Cloud",
            description: "A delicate floral blend of peony and lily of the valley softened with powdery musk.",
            shortDescription: "Peony and white florals",
            price: 5200,
            category: categories[0]._id,
            brand: "ScentLux Studio",
            stock: 46,
            isFeatured: true,
            ratings: 4.6,
            numReviews: 28,
            concentration: "Eau de Parfum",
            size: "80ml",
            notes: ["Peony", "Lily of the Valley", "Soft Musk", "White Amber"],
            tags: ["floral", "soft", "everyday", "light"],
            images: [
                {
                    url: "https://placehold.co/500x500/E7CFE0/FFFFFF?text=Peony+Cloud",
                    public_id: "peony_cloud",
                },
            ],
        },
    ]);
    console.log("Seed complete: 6 perfume categories and 10 perfume products.");
    process.exit(0);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=seedData.js.map