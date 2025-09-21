"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function BuyPage() {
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
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Buy a Home</h1>

        <div className="mb-8 flex flex-wrap gap-4">
          <Input
            type="text"
            placeholder="Enter location"
            className="flex-grow"
          />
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
              <SelectItem value="5000000-10000000">
                ₹50,00,000 - ₹1,00,00,000
              </SelectItem>
              <SelectItem value="10000000-20000000">
                ₹1,00,00,000 - ₹2,00,00,000
              </SelectItem>
              <SelectItem value="20000000-50000000">
                ₹2,00,00,000 - ₹5,00,00,000
              </SelectItem>
              <SelectItem value="50000000+">₹5,00,00,000+</SelectItem>
            </SelectContent>
          </Select>
          <Button>Search</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((listing) => (
            <Card key={listing._id}>
              <CardHeader>
                <CardTitle>{listing.title}</CardTitle>
              </CardHeader>
              <CardContent>
              <div >
                  <img src={listing.image} alt="image" className="aspect-video bg-muted mb-4" />
                  </div>
                <p className="text-muted-foreground mb-2">
                  {listing.address}
                </p>
                <p className="font-bold text-lg mb-2">₹{listing.price}</p>
                <p className="mb-4">
                  {" "}
                  {listing.bedrooms} Bedrooms | {listing.bathrooms} Bathrooms |{" "}
                  {listing.area.toLocaleString()} sqft
                </p>
                <Button asChild className="w-full">
                  <Link href={`/property/${listing._id}`}>View Property</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
