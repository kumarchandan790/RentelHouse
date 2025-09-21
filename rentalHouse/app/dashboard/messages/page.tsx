import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

export default function ViewMessagesPage() {
  const messages = [
    { id: 1, from: "John Doe", subject: "Inquiry about Modern Apartment", date: "2023-05-15" },
    { id: 2, from: "Jane Smith", subject: "Offer on Spacious Family Home", date: "2023-05-14" },
    { id: 3, from: "Mike Johnson", subject: "Question about Luxury Villa", date: "2023-05-13" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Messages</h1>
        <div className="grid gap-6">
          {messages.map((message) => (
            <Card key={message.id}>
              <CardHeader>
                <CardTitle>{message.subject}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-2">From: {message.from}</p>
                <p className="mb-4">Date: {message.date}</p>
                <Button asChild>
                  <Link href={`/dashboard/messages/${message.id}`}>Read Message</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

