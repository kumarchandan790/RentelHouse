'use client'
import { Navbar } from '@/components/Navbar'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from 'react'
import { useRouter,useSearchParams } from 'next/navigation'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'
const host = process.env.REACT_APP_HOST;

export default function ListPropertyPage() {

const searchParams = useSearchParams()
const postId = searchParams.get("data")

const [title, setTitle] = useState('')
const [propertyType, setPropertyType] = useState('house')
const [listing, setListing] = useState('rent')
const [price, setPrice] = useState('')
const [bedrooms, setBedrooms] = useState('')
const [bathrooms,setBathrooms] = useState('')
const [area,setArea] = useState('')
const [address,setAddress] = useState('')
const [description,setDescription] = useState('')
const [image,setImage] = useState('')
const [userId,setUserId] = useState('1')
const router = useRouter()
var today = new Date()
var date = today.getFullYear() + '-' + (today.getMonth() + 1 ) + '-' + today.getDate();

const handlePropertyChange = (e:string) => {
  setPropertyType(e); // Update state with selected value
};
const handleListingChange = (e:string) => {
  setListing(e); // Update state with selected value
};
const convertToBase64 = (file: Blob) => {
  const fileReader =new FileReader();
  fileReader.readAsDataURL(file);
  fileReader.onload = () => {
    if (fileReader.result && typeof fileReader.result === 'string') {
      setImage(fileReader.result); // Only set it if it's a string
    }
  };
}
const HandleImage = (e) => {
  const file = e.target.files[0];
  if (file) {
    convertToBase64(file);
  }
}

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // Handle listing logic here
  try {
    console.log("image :"+image)
    const respon = await fetch("http://localhost:5000/api/auth/createPost", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({title,propertyType,listing,price,bedrooms,bathrooms,area,address,description,image,date,userId})
    })
    const result=await respon.json();
      if(confirm(result.msg)){
        router.push('/')
      }
} catch (error) {
alert("Something went wrong");
}
}

return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">List Your Property</h1>
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Property Details</CardTitle>
            <CardDescription>Fill in the details of your property</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Property Title</label>
                <Input type="text" onChange={(e) => setTitle(e.target.value)} value={title} id="title" name="title" required />
              </div>
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Property Type</label>
                <Select onValueChange={handlePropertyChange} required>
                  <SelectTrigger  id="type">
                    <SelectValue placeholder="Select Property Type" />
                  </SelectTrigger>
                  <SelectContent  id="prop_type" >
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Listing Type</label>
                <Select onValueChange={handleListingChange} required>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select Listing Type" />
                  </SelectTrigger>
                  <SelectContent  >
                    <SelectItem value="sale">Sale</SelectItem>
                    <SelectItem value="rent">Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (₹)</label>
                <Input type="number" onChange={(e) => setPrice(e.target.value)} value={price} id="price" name="price" required />
              </div>
              <div>
                <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">Bedrooms</label>
                <Input type="number" id="bedrooms" name="bedrooms" onChange={(e) => setBedrooms(e.target.value)} value={bedrooms} required />
              </div>
              <div>
                <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">Bathrooms</label>
                <Input type="number" id="bathrooms" onChange={(e) => setBathrooms(e.target.value)} value={bathrooms} name="bathrooms" required />
              </div>
              <div>
                <label htmlFor="area" className="block text-sm font-medium text-gray-700">Area (sqft)</label>
                <Input type="number" id="area" onChange={(e) => setArea(e.target.value)} value={area} name="area" required />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                <Input type="text" id="address" onChange={(e) => setAddress(e.target.value)} value={address} name="address" required />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <Textarea id="description" onChange={(e) => setDescription(e.target.value)} value={description} name="description" rows={4} required />
              </div>
              <div>
                <label htmlFor="images" className="block text-sm font-medium text-gray-700">Images</label>
                <Input type="file" id="images" name="images" multiple onChange={(e) => {HandleImage(e)}} accept="image/*" />
              </div>
              <div className="flex justify-between">
                <Button type="submit">List Property</Button>
                <Button variant="outline" asChild>
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

