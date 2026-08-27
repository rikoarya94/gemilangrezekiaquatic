"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { CameraIcon, Trash2Icon, Loader2, VideoIcon, PlusIcon, FileTextIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Switch } from "@/components/ui/switch"
import { FishForm } from "../../fish-form"
import {
  addFishImage,
  addFishImageFile,
  deleteFishImage,
  addFishVideo,
  deleteFishVideo,
  addCertificate,
  deleteCertificate
} from "@/app/actions/fish"

interface EditFishClientProps {
  fish: any /* eslint-disable-line @typescript-eslint/no-explicit-any */
  products: { id: string; name: string }[]
  bloodlines: { id: string; name: string }[]
}

export default function EditFishClient({ fish, products, bloodlines }: EditFishClientProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const imageInputRef = useRef<HTMLInputElement>(null)
  const certFileInputRef = useRef<HTMLInputElement>(null)

  // Media Tab states
  const [isImageUploading, setIsImageUploading] = useState(false)
  const [videoUrl, setVideoUrl] = useState("")
  const [isVideoAdding, setIsVideoAdding] = useState(false)

  // Certificate Tab states
  const [certNumber, setCertNumber] = useState("")
  const [certIssuer, setCertIssuer] = useState("")
  const [certDate, setCertDate] = useState("")
  const [certFileBase64, setCertFileBase64] = useState("")
  const [isCertAdding, setIsCertAdding] = useState(false)

  // Mutations
  const uploadImageMutation = useMutation({
    mutationFn: async ({ file, featured }: { file: File; featured: boolean }) => {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("fishId", fish.id)
      formData.append("featured", featured.toString())
      formData.append("sortOrder", fish.images.length.toString())
      return await addFishImageFile(formData)
    },
    onSuccess: async (result) => {
      setIsImageUploading(false)
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error || "Failed to upload image")
      }
    },
    onError: () => {
      setIsImageUploading(false)
      toast.error("Something went wrong")
    },
  })

  const deleteImageMutation = useMutation({
    mutationFn: async (id: string) => {
      return await deleteFishImage(id, fish.id)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
  })

  const addVideoMutation = useMutation({
    mutationFn: async () => {
      return await addFishVideo(fish.id, videoUrl)
    },
    onSuccess: async (result) => {
      setIsVideoAdding(false)
      setVideoUrl("")
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      setIsVideoAdding(false)
      toast.error("Something went wrong")
    },
  })

  const deleteVideoMutation = useMutation({
    mutationFn: async (id: string) => {
      return await deleteFishVideo(id, fish.id)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
  })

  const addCertMutation = useMutation({
    mutationFn: async () => {
      return await addCertificate(fish.id, certNumber, certIssuer, certDate, certFileBase64)
    },
    onSuccess: async (result) => {
      setIsCertAdding(false)
      setCertNumber("")
      setCertIssuer("")
      setCertDate("")
      setCertFileBase64("")
      if (certFileInputRef.current) certFileInputRef.current.value = ""

      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      setIsCertAdding(false)
      toast.error("Something went wrong")
    },
  })

  const deleteCertMutation = useMutation({
    mutationFn: async (id: string) => {
      return await deleteCertificate(id, fish.id)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1024 * 1024 * 4) {
        toast.error("Image must be smaller than 4MB")
        return
      }

      setIsImageUploading(true)
      const isFeatured = fish.images.length === 0
      uploadImageMutation.mutate({ file, featured: isFeatured })
    }
  }

  const handleCertFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1024 * 1024 * 4) {
        toast.error("Certificate file must be smaller than 4MB")
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setCertFileBase64(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoUrl) return
    setIsVideoAdding(true)
    addVideoMutation.mutate()
  }

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!certNumber && !certIssuer && !certFileBase64) return
    setIsCertAdding(true)
    addCertMutation.mutate()
  }

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6 max-w-4xl px-4 lg:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Fish</h1>
          <p className="text-muted-foreground">
            Code: <code className="text-zinc-900 dark:text-foreground transition-colors duration-500 font-semibold">{fish.code}</code>
          </p>
        </div>
        <Button variant="outline" onClick={() => router.push("/dashboard/fishes")}>
          Back to List
        </Button>
      </div>

      <Tabs defaultValue="details" className="space-y-6">
        <TabsList>
          <TabsTrigger value="details">General Details</TabsTrigger>
          <TabsTrigger value="media">Media & Gallery</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Fish Specifications</CardTitle>
              <CardDescription>Update general details, sizes, pricing, and status.</CardDescription>
            </CardHeader>
            <CardContent>
              <FishForm initialData={fish} products={products} bloodlines={bloodlines} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fish Images</CardTitle>
              <CardDescription>Upload multiple photos of this fish. The first one will be featured.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {fish.images.map((img: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => (
                  <div key={img.id} className="relative group aspect-4/3 rounded-md border overflow-hidden bg-muted flex items-center justify-center">
                    <Image
                      src={img.url}
                      alt="Fish"
                      fill
                      className="object-cover"
                    />
                    {img.featured && (
                      <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded font-semibold">
                        Featured
                      </span>
                    )}
                    <button
                      onClick={() => deleteImageMutation.mutate(img.id)}
                      disabled={deleteImageMutation.isPending}
                      className="absolute top-2 right-2 bg-destructive text-destructive-foreground p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2Icon className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => imageInputRef.current?.click()}
                  disabled={isImageUploading}
                  className="aspect-4/3 rounded-md border border-dashed flex flex-col gap-2 items-center justify-center text-muted-foreground hover:text-zinc-900 dark:hover:text-foreground transition-colors duration-500 hover:border-border transition"
                >
                  {isImageUploading ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <>
                      <CameraIcon className="h-6 w-6" />
                      <span className="text-xs">Add Photo</span>
                    </>
                  )}
                </button>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  ref={imageInputRef}
                  onChange={handleImageUpload}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Videos</CardTitle>
              <CardDescription>Embed videos of this fish swimming. Enter external links.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleAddVideo} className="flex gap-4 items-end max-w-xl">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="video-url">Video URL</Label>
                  <Input
                    id="video-url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                  />
                </div>
                <Button type="submit" disabled={isVideoAdding || !videoUrl}>
                  {isVideoAdding ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusIcon className="mr-2 h-4 w-4" />}
                  Add Video
                </Button>
              </form>

              <div className="space-y-4">
                {fish.videos.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No videos added yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fish.videos.map((vid: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => (
                      <div key={vid.id} className="border rounded-md p-4 flex justify-between items-center bg-muted/40">
                        <div className="flex items-center gap-3">
                          <div className="bg-red-100 dark:bg-red-950 p-2 rounded-full">
                            <VideoIcon className="h-5 w-5 text-red-600" />
                          </div>
                          <div className="max-w-[200px] md:max-w-[280px]">
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-semibold truncate block hover:underline"
                            >
                              {vid.url}
                            </a>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => deleteVideoMutation.mutate(vid.id)}
                          disabled={deleteVideoMutation.isPending}
                        >
                          <Trash2Icon className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificates">
          <Card>
            <CardHeader>
              <CardTitle>Certificates of Authenticity</CardTitle>
              <CardDescription>Manage Breeder certificates, awards, and grading documents.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleAddCertificate} className="space-y-4 border p-4 rounded-md bg-muted/20 max-w-xl">
                <h3 className="text-sm font-semibold">Upload New Certificate</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cert-num">Certificate Number</Label>
                    <Input
                      id="cert-num"
                      placeholder="E.g., Dainichi-7789"
                      value={certNumber}
                      onChange={(e) => setCertNumber(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cert-issuer">Issuer / Breeder</Label>
                    <Input
                      id="cert-issuer"
                      placeholder="E.g., Gemilang Rezeki Aquatic"
                      value={certIssuer}
                      onChange={(e) => setCertIssuer(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cert-date">Issue Date</Label>
                    <Input
                      id="cert-date"
                      type="date"
                      value={certDate}
                      onChange={(e) => setCertDate(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cert-file">Certificate File (PDF or Image)</Label>
                    <Input
                      id="cert-file"
                      type="file"
                      accept="image/*,application/pdf"
                      ref={certFileInputRef}
                      onChange={handleCertFileUpload}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isCertAdding || (!certNumber && !certIssuer && !certFileBase64)}>
                  {isCertAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusIcon className="mr-2 h-4 w-4" />}
                  Save Certificate
                </Button>
              </form>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Existing Certificates</h3>
                {fish.certificates.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No certificates uploaded yet.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {fish.certificates.map((cert: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => (
                      <div key={cert.id} className="border rounded-md p-4 flex justify-between items-center bg-muted/40">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-100 dark:bg-blue-950 p-2 rounded-full">
                            <FileTextIcon className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{cert.certificateNumber || "No number"}</p>
                            <p className="text-xs text-muted-foreground">
                              Issuer: {cert.issuer || "-"} • Date: {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : "-"}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {cert.fileUrl && (
                            <a
                              href={cert.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-blue-600 hover:underline flex items-center"
                            >
                              View File
                            </a>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                            onClick={() => deleteCertMutation.mutate(cert.id)}
                            disabled={deleteCertMutation.isPending}
                          >
                            <Trash2Icon className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
