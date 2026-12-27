
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const { HoldingsMModel } = require("./model/HoldingsModel");
const { PositionModel } = require("./model/PositionModel");
const { OrderModel } = require("./model/OrderModel");
const { UserModel } = require("./model/UserModel");


const PORT = process.env.PORT || 3002;
const URL = process.env.MONGODB_URI;
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGINS ||
    "http://localhost:3000,http://localhost:3001")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

const app = express();
app.use(cors({ origin: FRONTEND_ORIGINS, credentials: true }));
app.use(bodyParser.json());
app.use(cookieParser());

const AUTH_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
};
const AUTH_TOKEN_MAX_AGE = 24 * 60 * 60 * 1000;

const requireJwtSecret = (res) => {
    if (process.env.JWT_SECRET) {
        return true;
    }
    console.error("JWT_SECRET is not configured");
    res.status(500).json({ error: "Authentication is not configured" });
    return false;
};

const setAuthCookie = (res, userId) => {
    const token = jwt.sign(
        { sub: userId.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
    res.cookie("token", token, {
        ...AUTH_COOKIE_OPTIONS,
        maxAge: AUTH_TOKEN_MAX_AGE,
    });
};

const publicUser = (user) => ({
    id: user._id,
    fullName: user.fullName,
    email: user.email,
});

const authenticateRequest = async (req, res, next) => {
    if (!requireJwtSecret(res)) {
        return;
    }
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ error: "Please log in to continue" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await UserModel.findById(payload.sub).select("fullName email");
        if (!user) {
            return res.status(401).json({ error: "Please log in to continue" });
        }
        req.user = user;
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ error: "Please log in to continue" });
        }
        console.error("Failed to authenticate request:", error);
        res.status(500).json({ error: "Authentication failed" });
    }
};

app.post("/api/auth/signup", async (req, res) => {
    const { fullName, email, password } = req.body || {};
    const normalizedName = typeof fullName === "string" ? fullName.trim() : "";
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
        !normalizedName ||
        normalizedName.length > 80 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
        typeof password !== "string" ||
        password.length < 8 ||
        password.length > 128
    ) {
        return res.status(400).json({
            error: "Enter a name, valid email, and password between 8 and 128 characters",
        });
    }
    if (!requireJwtSecret(res)) {
        return;
    }

    try {
        const user = await UserModel.register(
            new UserModel({ fullName: normalizedName, email: normalizedEmail }),
            password
        );
        setAuthCookie(res, user._id);
        res.status(201).json({
            message: "Account created successfully",
            user: publicUser(user),
        });
    } catch (error) {
        if (error.name === "UserExistsError" || error.code === 11000) {
            return res.status(409).json({ error: "An account with this email already exists" });
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: "Please check your account details" });
        }
        console.error("Failed to create account:", error);
        res.status(500).json({ error: "Could not create account" });
    }
});

app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!normalizedEmail || typeof password !== "string" || !password) {
        return res.status(400).json({ error: "Enter your email and password" });
    }
    if (!requireJwtSecret(res)) {
        return;
    }

    try {
        const { user, error } = await UserModel.authenticate()(
            normalizedEmail,
            password
        );
        if (!user) {
            if (error && ["AttemptTooSoonError", "TooManyAttemptsError"].includes(error.name)) {
                return res.status(429).json({
                    error: "Too many failed login attempts. Please try again later",
                });
            }
            return res.status(401).json({ error: "Incorrect email or password" });
        }

        setAuthCookie(res, user._id);
        res.json({
            message: "Logged in successfully",
            user: publicUser(user),
        });
    } catch (error) {
        console.error("Failed to log in:", error);
        res.status(500).json({ error: "Could not log in" });
    }
});

app.get("/api/auth/me", async (req, res) => {
    if (!requireJwtSecret(res)) {
        return;
    }
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ error: "Not logged in" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await UserModel.findById(payload.sub).select("fullName email");
        if (!user) {
            return res.status(401).json({ error: "Not logged in" });
        }
        res.json({ user: publicUser(user) });
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ error: "Not logged in" });
        }
        console.error("Failed to check login session:", error);
        res.status(500).json({ error: "Could not check login session" });
    }
});

app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token", AUTH_COOKIE_OPTIONS);
    res.json({ message: "Logged out successfully" });
});

const migrateLegacyPortfolio = async () => {
    const legacyOwnerEmail = process.env.LEGACY_PORTFOLIO_OWNER_EMAIL
        ?.trim()
        .toLowerCase();
    if (!legacyOwnerEmail) {
        return;
    }

    const owner = await UserModel.findOne({ email: legacyOwnerEmail });
    if (!owner) {
        throw new Error(
            `No account found for LEGACY_PORTFOLIO_OWNER_EMAIL: ${legacyOwnerEmail}`
        );
    }

    const unownedRecords = {
        $or: [{ userId: { $exists: false } }, { userId: null }],
    };
    const [holdings, positions, orders] = await Promise.all([
        HoldingsMModel.updateMany(unownedRecords, { $set: { userId: owner._id } }),
        PositionModel.updateMany(unownedRecords, { $set: { userId: owner._id } }),
        OrderModel.updateMany(unownedRecords, { $set: { userId: owner._id } }),
    ]);
    console.log(
        `Assigned legacy portfolio records to ${legacyOwnerEmail}: ` +
            `${holdings.modifiedCount} holdings, ${positions.modifiedCount} positions, ` +
            `${orders.modifiedCount} orders`
    );
};

// app.get("/addHolding", async (req, res) => {
//     const holdings = [
//         { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%", isLoss: false },
//         { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%", isLoss: false },
//         { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%", isLoss: false },
//         { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%", isLoss: true },
//         { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%", isLoss: false },
//         { name: "KPITTECH", qty: 5, avg: 250.3, price: 266.45, net: "+6.45%", day: "+3.54%", isLoss: false },
//         { name: "M&M", qty: 2, avg: 809.9, price: 779.8, net: "-3.72%", day: "-0.01%", isLoss: true },
//         { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%", isLoss: false },
//         { name: "SBIN", qty: 4, avg: 324.35, price: 430.2, net: "+32.63%", day: "-0.34%", isLoss: true },
//         { name: "SGBMAY29", qty: 2, avg: 4727.0, price: 4719.0, net: "-0.17%", day: "+0.15%", isLoss: false },
//         { name: "TATAPOWER", qty: 5, avg: 104.2, price: 124.15, net: "+19.15%", day: "-0.24%", isLoss: true },
//         { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%", isLoss: true },
//         { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%", isLoss: false },
//     ];

//     try {
//         await HoldingsMModel.bulkWrite(
//             holdings.map((holding) => ({
//                 updateMany: {
//                     filter: { name: holding.name },
//                     update: { $set: holding },
//                     upsert: true,
//                 },
//             }))
//         );
//         const addedHoldings = await HoldingsMModel.find({
//             name: { $exists: true },
//         });
//         res.json(addedHoldings);
//     } catch (error) {
//         console.error("Failed to add holdings:", error);
//         res.status(500).json({ error: "Failed to add holdings" });
//     }
// });



// app.get("/addPosition", async (req, res) => {
//     const positions = [
//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];

//     try {
//         await PositionModel.bulkWrite(
//             positions.map((position) => ({
//                 updateMany: {
//                     filter: { name: position.name },
//                     update: { $set: position },
//                     upsert: true,
//                 },
//             }))
//         );
//         const addedPositions = await PositionModel.find({
//             name: { $exists: true },
//         });
//         res.json(addedPositions);
//     } catch (error) {
//         console.error("Failed to add positions:", error);
//         res.status(500).json({ error: "Failed to add positions" });
//     }
// });

app.get("/allHoldings", authenticateRequest, async (req, res) => {
    try {
        const allHoldings = await HoldingsMModel.find({
            userId: req.user._id,
            name: { $exists: true },
        });
        res.json(allHoldings);
    } catch (error) {
        console.error("Failed to fetch holdings:", error);
        res.status(500).json({ error: "Failed to fetch holdings" });
    }
});
app.get("/allPositions", authenticateRequest, async (req, res) => {
    try {
        const allPositions = await PositionModel.find({
            userId: req.user._id,
            name: { $exists: true },
        });
        res.json(allPositions);
    } catch (error) {
        console.error("Failed to fetch positions:", error);
        res.status(500).json({ error: "Failed to fetch positions" });
    }
});
const formatNetChange = (price, averagePrice) => {
    const percentageChange = ((price - averagePrice) / averagePrice) * 100;
    return `${percentageChange >= 0 ? "+" : ""}${percentageChange.toFixed(2)}%`;
};

app.post("/newOrder", authenticateRequest, async (req, res) => {
    const { name, qty, price, mode } = req.body || {};
    if (
        typeof name !== "string" ||
        !name.trim() ||
        !Number.isInteger(qty) ||
        qty < 1 ||
        !Number.isFinite(price) ||
        price < 0.01 ||
        !["BUY", "SELL"].includes(mode)
    ) {
        return res.status(400).json({ error: "Invalid order details" });
    }

    try {
        const symbol = name.trim();
        const holding = await HoldingsMModel.findOne({
            userId: req.user._id,
            name: symbol,
        });

        if (
            holding &&
            (!Number.isInteger(holding.qty) ||
                !Number.isFinite(holding.avg) ||
                holding.avg <= 0)
        ) {
            return res.status(409).json({
                error: `The existing ${symbol} holding has invalid quantity or average price`,
            });
        }

        if (mode === "SELL") {
            if (!holding) {
                return res.status(409).json({
                    error: `You do not own any ${symbol} shares to sell`,
                });
            }
            if (!Number.isInteger(holding.qty) || qty > holding.qty) {
                return res.status(409).json({
                    error: `You can sell at most ${holding.qty || 0} ${symbol} shares`,
                });
            }
        }

        const newOrder = await OrderModel.create({
            userId: req.user._id,
            name: symbol,
            qty,
            price,
            mode,
        });

        try {
            if (mode === "BUY" && holding) {
                const nextQty = holding.qty + qty;
                const nextAveragePrice =
                    (holding.avg * holding.qty + price * qty) / nextQty;
                const updateResult = await HoldingsMModel.updateOne(
                    { _id: holding._id, userId: req.user._id, qty: holding.qty },
                    {
                        $set: {
                            qty: nextQty,
                            avg: nextAveragePrice,
                            price,
                            net: formatNetChange(price, nextAveragePrice),
                        },
                    }
                );

                if (updateResult.matchedCount !== 1) {
                    const error = new Error("The holding changed; please retry the order");
                    error.statusCode = 409;
                    throw error;
                }
            } else if (mode === "BUY") {
                await HoldingsMModel.create({
                    userId: req.user._id,
                    name: symbol,
                    qty,
                    avg: price,
                    price,
                    net: "+0.00%",
                    day: "+0.00%",
                    isLoss: false,
                });
            } else {
                const nextQty = holding.qty - qty;
                if (nextQty === 0) {
                    const deleteResult = await HoldingsMModel.deleteOne({
                        _id: holding._id,
                        userId: req.user._id,
                        qty: holding.qty,
                    });

                    if (deleteResult.deletedCount !== 1) {
                        const error = new Error("The holding changed; please retry the order");
                        error.statusCode = 409;
                        throw error;
                    }
                } else {
                    const updateResult = await HoldingsMModel.updateOne(
                        { _id: holding._id, userId: req.user._id, qty: holding.qty },
                        {
                            $set: {
                                qty: nextQty,
                                price,
                                net: formatNetChange(price, holding.avg),
                            },
                        }
                    );

                    if (updateResult.matchedCount !== 1) {
                        const error = new Error("The holding changed; please retry the order");
                        error.statusCode = 409;
                        throw error;
                    }
                }
            }
        } catch (holdingError) {
            const cleanupResult = await OrderModel.deleteOne({
                _id: newOrder._id,
                userId: req.user._id,
            });
            if (cleanupResult.deletedCount !== 1) {
                console.error("Failed to remove order after holding update failed:", newOrder._id);
            }
            throw holdingError;
        }

        res.status(201).json(newOrder);
    } catch (error) {
        if (error.statusCode === 409) {
            return res.status(409).json({ error: error.message });
        }
        console.error("Failed to place order:", error);
        res.status(500).json({ error: "Failed to place order" });
    }
});

app.get("/allOrders", authenticateRequest, async (req, res) => {
    try {
        const allOrders = await OrderModel.find({ userId: req.user._id }).sort({
            createdAt: -1,
        });
        res.json(allOrders);
    } catch (error) {
        console.error("Failed to fetch orders:", error);
        res.status(500).json({ error: "Failed to fetch orders" });
    }
});

mongoose.connect(URL)
    .then(migrateLegacyPortfolio)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Failed to connect to MongoDB or migrate legacy portfolio:", error);
        process.exitCode = 1;
    });

