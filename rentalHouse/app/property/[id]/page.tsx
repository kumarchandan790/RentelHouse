"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ViewPropertyPage({
  params,
}: {
  params: { id: string };
}) {
  // In a real application, you would fetch the property data based on the ID
  const property = {
    id: "params.id",
    title: "Luxurious Family Home",
    address: "123 Main St, Anytown, India",
    price: 75000000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2500,
    description:
      "This beautiful family home features spacious rooms, a modern kitchen, and a large backyard perfect for entertaining. Located in a quiet neighborhood with excellent schools nearby.",
    features: [
      "Hardwood floors",
      "Granite countertops",
      "Stainless steel appliances",
      "Central air",
      "Attached garage",
    ],
    images: [
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  };

  const host = "http://localhost:5000/";
  const i = 0;
  const [posts, setPosts] = useState([]);
  const [propertyData, setPropertyData] = useState({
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
    postImg: "/placeholder.svg",
    createdBy: "",
    date: "",
    status :"",
  });
  // if (propertyData.title == "") return <div>Loading...</div>;
  useEffect(() => {
    getPropertyData();
    getPost();
  }, []);

  const getPropertyData = async () => {
    const res = await fetch(host + "api/auth/fetchPostDetails", {
      method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({id:params.id})
    });
    const json = await res.json();
    const data = json.postsData;

    setPropertyData({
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
      status:data.status,
    });
  };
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
        <h1 className="text-4xl font-bold mb-4">{propertyData.title}</h1>
        <p className="text-xl text-muted-foreground mb-6">{propertyData.address}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="aspect-video relative mb-4">
              <Image
                 src={propertyData.postImg ? propertyData.postImg : "/placeholder.svg"}
                alt={propertyData.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {property.images.slice(1).map((image, index) => (
                <div key={index} className="aspect-video relative">
                  <Image
                    src={image}
                    alt={`${propertyData.title} - Image ${index + 2}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold">
                ₹{propertyData.price}
              </CardTitle>
              <CardDescription>
                {propertyData.bedrooms} Bedrooms | {propertyData.bathrooms} Bathrooms |{" "}
                {propertyData.area.toLocaleString()} sqft
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">{propertyData.description}</p>
              <h3 className="font-semibold mb-2">Features:</h3>
              <ul className="list-disc list-inside mb-4">
                {property.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href={`/contact-owner/${"params.id"}`}>
                    Contact Owner
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href={`/schedule-tour/${"params.id"}`}>
                    Schedule a Tour
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <h1 className="text-4xl font-bold mb-4">Similar Properties</h1>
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
                <p className="font-bold mb-2">₹{listing.price}</p>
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
