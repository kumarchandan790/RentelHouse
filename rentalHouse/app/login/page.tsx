'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from '@/components/Navbar'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [savedOtp, setSavedOtp] = useState('')
  const [display, setDisplay] = useState('none')
  const [loginDisplay, setLoginDisplay] = useState('block')

  const changedisplay = () => {
    setDisplay('none'); // Update color to blue
  };
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle login logic here
    console.log('Login attempt with:', { email, password })
  }
  const onOtpLogin = async () => {
    try {

      const respon = await fetch("http://localhost:5000/api/auth/verifyOtp", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({email, password,otp,savedOtp})
      })
      const result = await respon.json();
      console.log(result)
      if(result.login){
        localStorage.setItem("login","true")
        if(confirm(result.msg)){
          router.push('/')
        }else{
          router.push('/')
        }
      }else{
        alert(result.msg)
      }
          
    } catch (error) {
    alert("Can't Login you");
    }
  }
  const onLogin = async () =>{
    try {
      console.log('Registration attempt with:', { email, password })

      const respon = await fetch("http://localhost:5000/api/auth/loginUser", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({email, password})
      })
      const result =await respon.json();
      console.log(result)
      if(result.login){
        console.log(result)
        if(confirm(result.msg)){
          setDisplay('block')
          setSavedOtp(result.otp)
          setDisplay('block')
          setLoginDisplay('none')
          // router.push('/')
        }
      }else{
        alert(result.msg)
      }
          
    } catch (error) {
    alert("Can't Login you");
    }
  
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex justify-center items-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Login to Your Account</CardTitle>
            <CardDescription>Enter your email and password to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="grid w-full items-center gap-4" style={{ display: loginDisplay }}>
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button className="w-full mt-6" onClick={onLogin} type="submit">Login</Button>
              </div>
              <div className="grid w-full items-center gap-4" style={{ display: display }}>
              <div id="lyt-otp"  className="flex flex-col space-y-1.5">
                  <Label htmlFor="otp">OTP</Label>
                  <Input 
                    id="otp" 
                    type="number" 
                    placeholder="Enter your OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>
                <Button className="w-full mt-6" onClick={onOtpLogin} type="submit">Verify OTP</Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-2">
            <Link href="/forgot-password" className="text-sm text-primary hover:underline">
              Forgot your password?
            </Link>
            <div className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary hover:underline">
                Register here
              </Link>
            </div>
            <Button variant="outline" asChild className="mt-4">
              <Link href="/">Back to Home</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

