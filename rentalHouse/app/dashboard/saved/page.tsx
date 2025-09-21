import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

export default function ViewSavedPropertiesPage() {
  const savedProperties = [
    { id: 1, title: "Cozy Studio Apartment", price: "₹75,00,000" },
    { id: 2, title: "Beachfront Condo", price: "₹3,50,00,000" },
    { id: 3, title: "Mountain Retreat Cabin", price: "₹1,25,00,000" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Saved Properties</h1>
        <div className="grid gap-6">
          {savedProperties.map((property) => (
            <Card key={property.id}>
              <CardHeader>
                <CardTitle>{property.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-4">{property.price}</p>
                <div className="flex gap-4">
                  <Button asChild>
                    <Link href={`/property/${property.id}`}>View Property</Link>
                  </Button>
                  <Button variant="outline">Remove from Saved</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

