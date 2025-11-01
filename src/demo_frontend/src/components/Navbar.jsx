import React from 'react'
import { DropdownMenu, DropdownMenuTrigger } from './ui/dropdown-menu'
import { DropdownMenuItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator } from './ui/dropdown-menu'
import { Button } from './ui/button'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link, useNavigate } from '@tanstack/react-router'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
    const { setTheme } = useTheme()
    const { logout, user } = useAuth();
    const { navigate } = useNavigate();
    return (
        <nav className='p-4 flex items-center sticky top-0 bg-background z-10'>
            <div className='w-full flex items-center justify-between gap-4'>
                <div className="p-2 flex gap-4 items-center">
                    <Link to="/" className="[&.active]:font-bold">Home</Link>
                    <Link to="/about" className="[&.active]:font-bold">About</Link>
                    <Link to="/create_blog" className="[&.active]:font-bold">Create Blog</Link>
                </div>
                <div className='flex items-center gap-2'>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="icon">
                                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                                <span className="sr-only">Toggle theme</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setTheme("light")}>
                                Light
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("dark")}>
                                Dark
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("system")}>
                                System
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>TC</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>
                                Hello, {user?.name || 'User'}
                            </DropdownMenuItem>
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <Link to={`/profile/${user?.id}`}>Profile</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Billing</DropdownMenuItem>
                            <DropdownMenuItem>Team</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => logout()}>Logout</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </nav>
    )
}

export default Navbar