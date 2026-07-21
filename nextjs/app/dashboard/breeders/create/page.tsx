import { Metadata } from "next"
import { BreederForm } from "../breeder-form"

export const metadata: Metadata = {
  title: "Create Breeder",
  description: "Create a new breeder record",
}

export default function NewBreederPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Create Breeder</h1>
        <p className="text-muted-foreground">
          Create a new breeder profile.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <BreederForm />
      </div>
    </div>
  )
}
