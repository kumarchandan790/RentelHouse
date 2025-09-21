import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

export default function SellPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Sell Your Property</h1>
        <Card>
          <CardHeader>
            <CardTitle>List Your Property</CardTitle>
            <CardDescription>Reach thousands of potential buyers by listing your property on our platform</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/list-property">List Your Property Now</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

