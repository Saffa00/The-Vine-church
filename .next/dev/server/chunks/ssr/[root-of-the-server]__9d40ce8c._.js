module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/church-website-build/lib/stripe.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "stripe",
    ()=>stripe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$server$2d$only$2f$empty$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/next/dist/compiled/server-only/empty.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/stripe/esm/stripe.esm.node.js [app-rsc] (ecmascript)");
;
;
const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"](process.env.STRIPE_SECRET_KEY);
}),
"[project]/church-website-build/lib/donation-products.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DONATION_PRODUCTS",
    ()=>DONATION_PRODUCTS,
    "createCustomDonationProduct",
    ()=>createCustomDonationProduct
]);
const DONATION_PRODUCTS = [
    {
        id: "donation-25",
        name: "Donation - $25",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 2500
    },
    {
        id: "donation-50",
        name: "Donation - $50",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 5000
    },
    {
        id: "donation-100",
        name: "Donation - $100",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 10000
    },
    {
        id: "donation-250",
        name: "Donation - $250",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 25000
    },
    {
        id: "donation-500",
        name: "Donation - $500",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 50000
    },
    {
        id: "donation-1000",
        name: "Donation - $1000",
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: 100000
    }
];
function createCustomDonationProduct(amountInCents) {
    const amountInDollars = amountInCents / 100;
    return {
        id: `donation-custom-${amountInCents}`,
        name: `Donation - $${amountInDollars}`,
        description: "One-time donation to The Vine Christian Fellowship Ministries International",
        priceInCents: amountInCents,
        isCustom: true
    };
}
}),
"[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"402af30767dc9487218682fa3c433c67a794495f2e":"createDonationCheckoutSession"},"",""] */ __turbopack_context__.s([
    "createDonationCheckoutSession",
    ()=>createDonationCheckoutSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/lib/stripe.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$donation$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/lib/donation-products.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function createDonationCheckoutSession({ productId, customAmountCents, donationType, email, name, message }) {
    // Find preset product or create custom one
    let product = __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$donation$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DONATION_PRODUCTS"].find((p)=>p.id === productId);
    if (!product && productId.startsWith("donation-custom-") && customAmountCents) {
        // Validate custom amount (minimum $1, maximum $50,000)
        if (customAmountCents < 100 || customAmountCents > 5000000) {
            throw new Error("Invalid donation amount");
        }
        product = (0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$donation$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createCustomDonationProduct"])(customAmountCents);
    }
    if (!product) {
        throw new Error(`Product with id "${productId}" not found`);
    }
    // Create Stripe checkout session with embedded UI
    const session = await __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].checkout.sessions.create({
        ui_mode: "embedded",
        redirect_on_completion: "never",
        customer_email: email || undefined,
        line_items: [
            {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: product.name,
                        description: product.description
                    },
                    unit_amount: product.priceInCents,
                    ...donationType === "recurring" && {
                        recurring: {
                            interval: "month"
                        }
                    }
                },
                quantity: 1
            }
        ],
        mode: donationType === "recurring" ? "subscription" : "payment",
        metadata: {
            donorName: name || "",
            donorMessage: message || "",
            donationType
        }
    });
    return session.client_secret;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createDonationCheckoutSession
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createDonationCheckoutSession, "402af30767dc9487218682fa3c433c67a794495f2e", null);
}),
"[project]/church-website-build/.next-internal/server/app/donate/page/actions.js { ACTIONS_MODULE0 => \"[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$actions$2f$donations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)");
;
}),
"[project]/church-website-build/.next-internal/server/app/donate/page/actions.js { ACTIONS_MODULE0 => \"[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "402af30767dc9487218682fa3c433c67a794495f2e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$actions$2f$donations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createDonationCheckoutSession"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f2e$next$2d$internal$2f$server$2f$app$2f$donate$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$actions$2f$donations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/church-website-build/.next-internal/server/app/donate/page/actions.js { ACTIONS_MODULE0 => "[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$actions$2f$donations$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/lib/actions/donations.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9d40ce8c._.js.map