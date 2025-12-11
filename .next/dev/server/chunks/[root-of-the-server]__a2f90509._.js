module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/church-website-build/lib/supabase/server.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/@supabase/ssr/dist/module/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/next/headers.js [app-route] (ecmascript)");
;
;
async function createClient() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createServerClient"])(("TURBOPACK compile-time value", "https://jgqjqgoqcnikrnnvstvn.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpncWpxZ29xY25pa3JubnZzdHZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxOTA1MDAsImV4cCI6MjA3OTc2NjUwMH0.M-mZHiO4I2ArUrjixZsyzMwcMZBYyT3UnLyf805s9Ng"), {
        cookies: {
            getAll () {
                return cookieStore.getAll();
            },
            setAll (cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options })=>cookieStore.set(name, value, options));
                } catch  {
                // The "setAll" method was called from a Server Component.
                // This can be ignored if you have middleware refreshing user sessions.
                }
            }
        }
    });
}
}),
"[project]/church-website-build/app/api/photos/upload/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/church-website-build/lib/supabase/server.ts [app-route] (ecmascript)");
;
;
// Media Team Password - Change this to your secure password
const MEDIA_TEAM_PASSWORD = "DEVINE";
async function POST(request) {
    try {
        const formData = await request.formData();
        const photo = formData.get("photo");
        const title = formData.get("title");
        const description = formData.get("description");
        const name = formData.get("name");
        const password = formData.get("password");
        // Validate media team password
        if (!password || password !== MEDIA_TEAM_PASSWORD) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid media team password. Access denied."
            }, {
                status: 401
            });
        }
        if (!photo || !title) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Photo and title are required"
            }, {
                status: 400
            });
        }
        // Validate file type
        if (!photo.type.startsWith("image/")) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "File must be an image"
            }, {
                status: 400
            });
        }
        // Validate file size (5MB max)
        if (photo.size > 5 * 1024 * 1024) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Image must be less than 5MB"
            }, {
                status: 400
            });
        }
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])();
        // Generate unique filename with jpg extension
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.jpg`;
        const filePath = fileName;
        // Convert File to ArrayBuffer then to Buffer for upload
        const arrayBuffer = await photo.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);
        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage.from("user_photo").upload(filePath, buffer, {
            contentType: photo.type,
            upsert: false
        });
        if (uploadError) {
            console.error("Storage upload error:", uploadError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: `Storage error: ${uploadError.message}`
            }, {
                status: 500
            });
        }
        // Get public URL
        const { data: { publicUrl } } = supabase.storage.from("user_photo").getPublicUrl(filePath);
        // Save metadata to database
        const { data: photoData, error: dbError } = await supabase.from("user_photos").insert({
            title,
            description: description || null,
            uploader_name: name || null,
            photo_url: publicUrl,
            service_date: new Date().toISOString().split("T")[0],
            is_approved: false
        }).select().single();
        if (dbError) {
            console.error("Database error:", dbError);
            // Try to delete the uploaded file if database insert fails
            await supabase.storage.from("user-photos").remove([
                filePath
            ]);
            return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Failed to save photo metadata"
            }, {
                status: 500
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Photo uploaded successfully",
            photo: photoData
        });
    } catch (error) {
        console.error("Photo upload error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$church$2d$website$2d$build$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "An unexpected error occurred"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a2f90509._.js.map