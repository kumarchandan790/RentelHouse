import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

export default function ContactOwnerPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Contact Owner</h1>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Send a Message to the Owner</CardTitle>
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
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <Textarea id="message" name="message" rows={4} required />
              </div>
              <div className="flex justify-between">
                <Button type="submit">Send Message</Button>
                <Button variant="outline" asChild>
                  <Link href={`/property/${params.id}`}>Back to Property</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Start a Chat</h2>
          <Card>
            <CardContent className="p-4">
              <div className="mb-4 h-64 bg-muted rounded-lg flex items-center justify-center">
                Chat messages will appear here
              </div>
              <div className="flex gap-2">
                <Input type="text" placeholder="Type your message..." className="flex-grow" />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

