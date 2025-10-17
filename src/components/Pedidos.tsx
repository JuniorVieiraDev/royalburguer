"use client"
import { useContext } from 'react'
import { CartContext } from '../contexts/Cart'
import Link from 'next/link'
import React from 'react'
import { FaCartPlus } from 'react-icons/fa6'

const Pedidos = () => {
    const { amount } = useContext(CartContext)


    return (
        <>
            {amount > 0 && (
                <Link href='/carrinho'>
                    <div className='bg-red-600 hover:bg-red-950 duration-400 py-2 px-4 rounded-full w-full max-w-xs fixed bottom-2 left-1/2 transform -translate-x-1/2 text-lg font-bold flex justify-between items-center'>
                        ({amount}) Ver carrinho <FaCartPlus size={24} />
                    </div>
                </Link>
            )}
        </>
    )
}

export default Pedidos