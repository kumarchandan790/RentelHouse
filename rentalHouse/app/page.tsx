"use client";
import Link from 'next/link'
import { Search, Home, DollarSign, Key } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Navbar } from '@/components/Navbar'
import { useState, useEffect } from "react";

export default function HomePage() {

  const host = "http://localhost:5000/";
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    getPost();
  }, []);

  // get similar posts
  const getPost = async () => {
    const res = await fetch(host + "api/auth/fetchListingPost", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });
    const json = await res.json();
    const data = json.posts;
    setPosts(data);
    console.log("login :"+localStorage.getItem("login"))
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="bg-muted py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-6">Find Your Dream Home</h1>
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-4">
              <Input type="text" placeholder="Enter an address, city, or ZIP code" className="flex-grow" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-5000000">₹0 - ₹50,00,000</SelectItem>
                  <SelectItem value="5000000-10000000">₹50,00,000 - ₹1,00,00,000</SelectItem>
                  <SelectItem value="10000000-20000000">₹1,00,00,000 - ₹2,00,00,000</SelectItem>
                  <SelectItem value="20000000-50000000">₹2,00,00,000 - ₹5,00,00,000</SelectItem>
                  <SelectItem value="50000000+">₹5,00,00,000+</SelectItem>
                </SelectContent>
              </Select>
              <Button type="submit">
                <Search className="mr-2 h-4 w-4" /> Search
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">What are you looking for?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Home className="mx-auto h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Buy a home</h3>
                <p className="mb-4">Find your place with an immersive photo experience and the most listings.</p>
                <Button variant="outline" asChild>
                  <Link href="/buy">Search homes</Link>
                </Button>
              </div>
              <div className="text-center">
                <DollarSign className="mx-auto h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Sell a home</h3>
                <p className="mb-4">No matter what path you take to sell your home, we can help you navigate a successful sale.</p>
                <Button variant="outline" asChild>
                  <Link href="/sell">See your options</Link>
                </Button>
              </div>
              <div className="text-center">
                <Key className="mx-auto h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Rent a home</h3>
                <p className="mb-4">We're creating a seamless online experience – from shopping on the largest rental network, to applying, to paying rent.</p>
                <Button variant="outline" asChild>
                  <Link href="/rent">Find rentals</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((listing) => (
                <div key={listing._id} className="bg-card rounded-lg overflow-hidden shadow-lg">
                  <img src={listing.image} alt="image" className="aspect-video bg-muted mb-4" />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{listing.title}</h3>
                    <p className="text-muted-foreground mb-4">{listing.address}</p>
                    <p className="font-bold mb-4">₹{listing.price}</p>
                    <Button asChild className="w-full">
                      <Link href={`/property/${listing._id}`}>View Property</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted mt-16 py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">© 2025 RentalHouse.com. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

