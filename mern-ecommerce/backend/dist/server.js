"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const database_1 = __importDefault(require("./config/database"));
// Import routes
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const categoryRoutes_1 = __importDefault(require("./routes/categoryRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const reviewRoutes_1 = __importDefault(require("./routes/reviewRoutes"));
const uploadRoutes_1 = __importDefault(require("./routes/uploadRoutes"));
const discountRoutes_1 = __importDefault(require("./routes/discountRoutes"));
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const wishlistRoutes_1 = __importDefault(require("./routes/wishlistRoutes"));
// Import middleware
const errorMiddleware_1 = __importDefault(require("./middleware/errorMiddleware"));
const app = (0, express_1.default)();
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: "Too many requests, please try again later.",
});
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.CLIENT_URL || "http://localhost:5174",
    credentials: true,
}));
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "10mb" }));
app.use("/api", limiter);
// Routes
app.use("/api/auth", authRoutes_1.default);
app.use("/api/products", productRoutes_1.default);
app.use("/api/categories", categoryRoutes_1.default);
app.use("/api/orders", orderRoutes_1.default);
app.use("/api/users", userRoutes_1.default);
app.use("/api/reviews", reviewRoutes_1.default);
app.use("/api/upload", uploadRoutes_1.default);
app.use("/api/discount", discountRoutes_1.default);
app.use("/api/dashboard", dashboardRoutes_1.default);
app.use("/api/wishlist", wishlistRoutes_1.default);
// Health check
app.get("/api/health", (_req, res) => {
    res.json({
        success: true,
        message: "ScentLux Atelier API is running",
        timestamp: new Date(),
    });
});
// Error handler
app.use(errorMiddleware_1.default);
// Connect MongoDB & Start Server
const PORT = parseInt(process.env.PORT || "5001", 10);
(0, database_1.default)().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    });
});
exports.default = app;
//# sourceMappingURL=server.js.map