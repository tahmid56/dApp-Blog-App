import React, { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useAuth } from '../context/AuthContext'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '../components/ui/field'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { demo_backend } from '../../../declarations/demo_backend';
import { Spinner } from '../components/ui/spinner'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  const [formValue, setFormValue] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try{
      setLoading(true);
      const res = await demo_backend.login({
        email: [formValue.email],
        password: [formValue.password],
      })
      if(res.Ok){
        login({
          id: res.Ok.id,
          name: res.Ok.name,
          email: res.Ok.email,
        })
      }
    }catch(err){
      console.error(err);
      setError(err.message || err);
    }finally{
      setLoading(false);
      setFormValue({
        email: '',
        password: '',
      })
    }
  }

  return (
    <div className="p-4 flex justify-center items-center h-screen">
      {
        loading ? (
          <Card className='flex p-4 items-center'>
            <Spinner /> 
            <p className='ml-2'>Logging in...</p>
          </Card>
        ) : (
          <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={formValue.email}
                  onChange={(e) => setFormValue({ ...formValue, email: e.target.value })}
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" 
                  type="password" 
                  value={formValue.password} 
                  onChange={(e) => setFormValue({ ...formValue, password: e.target.value })} 
                required />
              </Field>
              <Field>
                <Button type="submit">Login</Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link to="/register">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
        )
      }
    </div>
  )
}
