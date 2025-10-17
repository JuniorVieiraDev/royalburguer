"use client"
import { useContext } from 'react'
import { CartContext } from '../../contexts/Cart'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaCartPlus } from 'react-icons/fa6'


const Carrinho = () => {
    const { cart, handleAddCart, removerItem, totalValor } = useContext(CartContext)




    return (
        <div className='w-full max-w-7xl mx-auto py-8 px-2'>

            <h2 className='font-medium text-2xl text-center mb-3'>
                Meu carrinho
            </h2>

            <div className='mb-5'>
                <Link
                    href='/'
                    className='bg-white text-black font-bold p-2 rounded mb-3'
                >
                    Voltar
                </Link>
            </div>

            {cart.length === 0 && (
                <div className='flex flex-col justify-center items-center gap-10'>
                    <FaCartPlus
                        size={70}
                    />
                    <p className='text-2xl'>Carrinho Vazio</p>
                </div>
            )}

            {cart.map((item) => (
                <section className='flex flex-col gap-5 md:flex-row items-center justify-between border-b-2 border-gray-300 py-3 ' key={item.id}>
                    <Image
                        alt='testes'
                        src={item.image}
                        width={100}
                        height={100}
                    />

                    <strong>
                        Preço: R$ {item.preco}
                    </strong>

                    <div className='flex items-center justify-center gap-4'>
                        <button
                            className='bg-white rounded px-2 text-black font-bold hover:bg-gray-300 hover:cursor-pointer transition duration-300'
                            onClick={() => removerItem(item)}
                        >
                            -
                        </button>

                        {item.quantidade}

                        <button
                            className='bg-white rounded px-2 text-black font-bold hover:bg-gray-300 hover:cursor-pointer transition duration-300'
                            onClick={() => handleAddCart(item)}
                        >
                            +
                        </button>
                    </div>

                    <strong>
                        Total: {item.total.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </strong>

                </section>
            ))}

            {cart.length !== 0 && (
                <div>

                    <p className='font-medium text-2xl mt-5'>
                        Total: {totalValor}
                    </p>

                    <div className='mt-5'>

                        <button
                            className='bg-white text-black font-bold p-2 rounded mb-3 cursor-pointer'
                            onClick={() => {
                                const numero = '21999999999'
                                const mensagem = `
                                🛒 *Novo Pedido:*

                                ${cart.map((item) =>
                                    `• ${item.nome} (${item.quantidade}x) - ${item.total}`
                                ).join("\n")}
                                -----------------
                                💰 *TOTAL:* ${totalValor}
                                `

                                const texto = encodeURIComponent(mensagem)
                                const url = `https://wa.me/${numero}?text=${texto}`

                                window.open(url, '_blank')

                            }}
                        >
                            Pagar
                        </button>


                    </div>

                </div>
            )}



        </div>
    )
}

export default Carrinho