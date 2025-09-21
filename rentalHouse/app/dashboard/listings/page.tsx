"use client";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useState, useEffect } from "react";
// const host = process.env.REACT_APP_HOST;

export default function ViewListingsPage() {
  const host = "http://localhost:5000/";
  const [particularPost, setParticularPost] = useState({
    id: "",
    title: "",
    propertyType: "",
    listingType: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    address: "",
    description: "",
    postImg: "",
    createdBy: "",
    date: "",
  });
  const [posts, setPosts] = useState([]);
  const listings = [
    {
      id: 1,
      title: "Modern Apartment in City Center",
      price: "₹1,50,00,000",
      status: "Active",
    },
    {
      id: 2,
      title: "Spacious Family Home with Garden",
      price: "₹2,75,00,000",
      status: "Pending",
    },
    {
      id: 3,
      title: "Luxury Villa with Pool",
      price: "₹5,00,00,000",
      status: "Sold",
    },
  ];

  //fetching APIs

  useEffect(() => {
    getPost();
  }, []);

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

    setParticularPost({
      id: data._id,
      title: data.title,
      propertyType: data.property_type,
      listingType: data.listing_type,
      price: data.price,
      bedrooms: data.bedroom,
      bathrooms: data.bath,
      area: data.area,
      address: data.address,
      description: data.description,
      postImg: data.image,
      createdBy: data.created_by,
      date: data.created_date,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-4">
          <h1 className="text-4xl font-bold mb-8">My Listings</h1>
          <Button asChild>
            <Link href={"../list-property"}>List New Property</Link>
          </Button>
        </div>
        <div className="grid gap-6">
          {posts.map((listing) => (
            <Card key={listing._id}>
              <CardHeader>
                <CardTitle>{listing.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div>
                    <p className="text-2xl font-bold mb-2">₹{listing.price}</p>
                    <p className="mb-4">Address: {listing.address}</p>
                    <p className="mb-4">Status: {listing.status}</p>
                  </div>
                  <div>
                    <img src={listing.image} width="10%" alt="" />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button asChild>
                    <Link href={`/property/${listing._id}`}>View Property</Link>
                  </Button>
                  <Button variant="outline">
                    <Link href={{ pathname: '../list-property',query:{data: `${listing._id}`} }} > Edit Listing</Link>
                    {/* <Link href={`../list-property/${listing._id}`} > Edit Listing</Link> */}
                    </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-6">
          {listings.map((listing) => (
            <Card key={listing.id}>
              <CardHeader>
                <CardTitle>{listing.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold mb-2">{listing.price}</p>
                <p className="mb-4">Status: {listing.status}</p>
                <div className="flex gap-4">
                  <Button asChild>
                    <Link href={`/property/${listing.id}`}>View Property</Link>
                  </Button>
                  <Button variant="outline">Edit Listing</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
