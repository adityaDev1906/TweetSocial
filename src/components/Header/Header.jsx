import React from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux' // to check in store the user is login or not
import { useNavigate } from 'react-router-dom'

function Header() {
    const authStatus = useSelector((state) => state.auth.status )
    const navigate = useNavigate()

    const navItems = [
        {
            name: 'Home',
            slug: '/',
            active: true
        },
        {
            name: 'Login',
            slug: '/login',
            active: !authStatus,
        },
        {
            name: 'Signup',
            slug: '/signup',
            active: !authStatus,
        },
        {
            name: 'All Posts',
            slug: '/all-posts',
            active: authStatus,
        },
        {
            name: 'Add Post',
            slug: '/add-post',
            active: authStatus,
        },
    ]
  return (
    <header className='py-3 shadow bg-gray-200'>
        <Container>
            <nav className='flex'>
                <div className='mr-4'>
                    <Link to='/'>
                        <Logo width='70px' />
                    </Link>
                </div>
                {/* The things which are repeating put the key over there like li*/}
                <ul className='flex ml-auto'>
                    {navItems.map((item) => 
                    item.active ? (
                        <li key={item.name}>
                            <button onClick={() => navigate(item.slug)}
                             className='inline-block px-6 py-2 duration-200 hover:bg-blue-200 rounded-full' 
                             >{item.name}</button>
                        </li>
                    ) : null
                    )}
                    {authStatus && (
                        <li>
                            <LogoutBtn />
                        </li>
                    )}
                </ul>
            </nav>
        </Container>
    </header>
  )
}

export default Header