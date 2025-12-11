"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Upload, ImageIcon, Loader2, CheckCircle, Lock } from "lucide-react"

export function PhotoUpload() {
    const [isUploading, setIsUploading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (!file.type.startsWith("image/")) {
                setError("Please select an image file")
                return
            }
            if (file.size > 5 * 1024 * 1024) {
                setError("Image must be less than 5MB")
                return
            }
            setSelectedFile(file)
            setError(null)
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!selectedFile) {
            setError("Please select a photo to upload")
            return
        }

        setIsUploading(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            formData.set("photo", selectedFile)

            const response = await fetch("/api/photos/upload", {
                method: "POST",
                body: formData,
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || "Failed to upload photo")
            }

            setSuccess(true)
            setSelectedFile(null)
            setPreview(null)
            if (fileInputRef.current) {
                fileInputRef.current.value = ""
            }
            ; (e.target as HTMLFormElement).reset()

            // Reset success message after 5 seconds
            setTimeout(() => setSuccess(false), 5000)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to upload photo")
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                    <Upload className="h-5 w-5 text-primary" />
                    Media Team Upload
                </CardTitle>
                <CardDescription className="flex items-center gap-1">
                    <Lock className="h-3 w-3" />
                    Restricted to Media Team members only
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Media Team Password */}
                    <div className="space-y-2 p-4 bg-primary/5 rounded-lg border border-primary/20">
                        <Label htmlFor="password" className="flex items-center gap-2 text-primary font-medium">
                            <Lock className="h-4 w-4" />
                            Media Team Password *
                        </Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter media team password"
                            required
                            className="border-primary/30"
                        />
                        <p className="text-xs text-muted-foreground">
                            Contact your media team leader for the password
                        </p>
                    </div>

                    {/* Photo Upload Area */}
                    <div
                        className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {preview ? (
                            <div className="relative">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="max-h-48 mx-auto rounded-lg object-cover"
                                />
                                <p className="mt-2 text-sm text-muted-foreground">Click to change photo</p>
                            </div>
                        ) : (
                            <div className="py-8">
                                <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                                <p className="mt-2 text-muted-foreground">Click to select a photo</p>
                                <p className="text-xs text-muted-foreground mt-1">Max size: 5MB</p>
                            </div>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            name="photo"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            placeholder="e.g., Sunday Worship Service"
                            required
                        />
                    </div>

                    {/* Uploader Name */}
                    <div className="space-y-2">
                        <Label htmlFor="name">Your Name (optional)</Label>
                        <Input
                            id="name"
                            name="name"
                            placeholder="Your name"
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="description">Description (optional)</Label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Tell us about this moment..."
                            rows={3}
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="text-sm text-destructive">{error}</p>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="flex items-center gap-2 text-primary">
                            <CheckCircle className="h-4 w-4" />
                            <p className="text-sm">Photo uploaded successfully!</p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" disabled={isUploading || !selectedFile}>
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload className="mr-2 h-4 w-4" />
                                Upload Photo
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

