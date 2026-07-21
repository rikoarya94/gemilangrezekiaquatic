import { Metadata } from "next"
import FishesClient from "./fishes-client"

export const metadata: Metadata = {
  title: "Fishes",
  description: "Manage individual fish records and listings.",
}

export default function FishesPage() {
  return <FishesClient />
}
