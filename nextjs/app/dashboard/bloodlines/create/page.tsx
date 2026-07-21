import { Metadata } from "next"
import { BloodlineForm } from "../bloodline-form"

export const metadata: Metadata = {
  title: "Create Bloodline",
  description: "Create a new bloodline record",
}

export default function NewBloodlinePage() {
  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Create Bloodline</h1>
        <p className="text-muted-foreground">
          Create a new bloodline.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <BloodlineForm />
      </div>
    </div>
  )
}
