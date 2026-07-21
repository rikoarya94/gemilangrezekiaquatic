import { Metadata } from "next"
import { UserForm } from "../user-form"

export const metadata: Metadata = {
  title: "Create User",
  description: "Create a new platform user",
}

export default function CreateUserPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Create User</h1>
        <p className="text-muted-foreground">
          Add a new user and assign their access permissions.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <UserForm />
      </div>
    </div>
  )
}
