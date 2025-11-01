import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card'
import { Field, FieldLabel, FieldGroup, FieldDescription } from '../components/ui/field'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { useState } from 'react'
import { demo_backend } from '../../../declarations/demo_backend'
import { Spinner } from '../components/ui/spinner'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})


function RegisterPage() {
  const [formValue, setFormValue] = useState({
    email: '',
    name: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()
  let handleRegister = async (e) => {
    e.preventDefault()
    try {
      setLoading(true);
      const user_val = {
        name: [formValue.name],
        email: [formValue.email],
        password: [formValue.password],
      }
      const user = await demo_backend.register_user(user_val);
      console.log("created user:", user)
      if (user?.Ok) {
        navigate({ to: '/login' })
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 flex justify-center items-center h-screen">
      {
        loading ?
          <Card className='flex p-4 items-center'>
            <Spinner />
            <p className='ml-2'>Registering...</p>
          </Card> :
          <Card>
            <CardHeader>
              <CardTitle>Create a new account</CardTitle>
              <CardDescription>
                Enter your email below to create a new account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRegister}>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      value={formValue.email}
                      onChange={(e) => setFormValue({ ...formValue, email: e.target.value })}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formValue.name}
                      onChange={(e) => setFormValue({ ...formValue, name: e.target.value })}
                      required
                    />
                  </Field>
                  <Field>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="password" >Password</FieldLabel>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="******"
                      value={formValue.password}
                      onChange={(e) => setFormValue({ ...formValue, password: e.target.value })}
                      required
                    />
                  </Field>
                  <Field>
                    <Button type="submit">Register</Button>
                    <FieldDescription className="text-center">
                      Already have an account? <Link to="/login">Sign in</Link>
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
      }
    </div>
  )
}
