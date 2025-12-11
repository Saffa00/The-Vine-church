import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// Media Team Password - Change this to your secure password
const MEDIA_TEAM_PASSWORD = "DEVINE"

export async function POST(request: Request) {
    try {
        const formData = await request.formData()
        const photo = formData.get("photo") as File
        const title = formData.get("title") as string
        const description = formData.get("description") as string | null
        const name = formData.get("name") as string | null
        const password = formData.get("password") as string

        // Validate media team password
        if (!password || password !== MEDIA_TEAM_PASSWORD) {
            return NextResponse.json(
                { error: "Invalid media team password. Access denied." },
                { status: 401 }
            )
        }

        if (!photo || !title) {
            return NextResponse.json(
                { error: "Photo and title are required" },
                { status: 400 }
            )
        }

        // Validate file type
        if (!photo.type.startsWith("image/")) {
            return NextResponse.json(
                { error: "File must be an image" },
                { status: 400 }
            )
        }

        // Validate file size (5MB max)
        if (photo.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { error: "Image must be less than 5MB" },
                { status: 400 }
            )
        }

        const supabase = await createClient()

        // Generate unique filename with jpg extension
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.jpg`
        const filePath = fileName

        // Convert File to ArrayBuffer then to Buffer for upload
        const arrayBuffer = await photo.arrayBuffer()
        const buffer = new Uint8Array(arrayBuffer)

        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from("user_photo")
            .upload(filePath, buffer, {
                contentType: photo.type,
                upsert: false,
            })

        if (uploadError) {
            console.error("Storage upload error:", uploadError)
            return NextResponse.json(
                { error: `Storage error: ${uploadError.message}` },
                { status: 500 }
            )
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
            .from("user_photo")
            .getPublicUrl(filePath)

        // Save metadata to database
        const { data: photoData, error: dbError } = await supabase
            .from("user_photos")
            .insert({
                title,
                description: description || null,
                uploader_name: name || null,
                photo_url: publicUrl,
                service_date: new Date().toISOString().split("T")[0],
                is_approved: false, // Requires admin approval
            })
            .select()
            .single()

        if (dbError) {
            console.error("Database error:", dbError)
            // Try to delete the uploaded file if database insert fails
            await supabase.storage.from("user-photos").remove([filePath])
            return NextResponse.json(
                { error: "Failed to save photo metadata" },
                { status: 500 }
            )
        }

        return NextResponse.json({
            success: true,
            message: "Photo uploaded successfully",
            photo: photoData,
        })
    } catch (error) {
        console.error("Photo upload error:", error)
        return NextResponse.json(
            { error: "An unexpected error occurred" },
            { status: 500 }
        )
    }
}
