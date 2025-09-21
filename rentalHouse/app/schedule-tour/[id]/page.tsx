import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

export default function ScheduleTourPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Schedule a Tour</h1>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Book a Property Tour</CardTitle>
            <CardDescription>Property ID: {params.id}</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Name</label>
                <Input type="text" id="name" name="name" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Your Email</label>
                <Input type="email" id="email" name="email" required />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <Input type="tel" id="phone" name="phone" required />
              </div>
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">Preferred Date</label>
                <Input type="date" id="date" name="date" required />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-700">Preferred Time</label>
                <Input type="time" id="time" name="time" required />
              </div>
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Additional Notes</label>
                <Textarea id="notes" name="notes" rows={4} />
              </div>
              <div className="flex justify-between">
                <Button type="submit">Schedule Tour</Button>
                <Button variant="outline" asChild>
                  <Link href={`/property/${params.id}`}>Back to Property</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

