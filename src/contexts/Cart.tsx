"use client"
import { createContext, useState } from 'react'
import { Produto, CartProps, CartProviderProps } from '../types/types'

interface CartContext {
    cart: CartProps[],
    amount: number,
    handleAddCart: (novoItem: Produto) => void,
    removerItem: (produto: CartProps) => void,
    totalValor: string,
}


export const CartContext = createContext({} as CartContext)

function CartProvider({ children }: CartProviderProps) {
    const [cart, setCart] = useState<CartProps[]>([])
    const [totalValor, setTotalValor] = useState("")

    function handleAddCart(novoItem: Produto) {
        const indexItem = cart.findIndex(item => item.id === novoItem.id)

        if (indexItem !== -1) {
            let cartList = cart

            cartList[indexItem].quantidade = cartList[indexItem].quantidade + 1
            cartList[indexItem].total = cartList[indexItem].quantidade * cartList[indexItem].preco

            setCart(cartList)
            totalCarrinho(cartList)
            return
        }

        let data = {
            ...novoItem,
            quantidade: 1,
            total: novoItem.preco
        }

        setCart(products => [...products, data])
        totalCarrinho([...cart, data])


    }

    function removerItem(produto: CartProps) {
        const indexItem = cart.findIndex(item => item.id === produto.id)

        if (cart[indexItem]?.quantidade > 1) {
            let cartList = cart

            cartList[indexItem].quantidade = cartList[indexItem].quantidade - 1
            cartList[indexItem].total = cartList[indexItem].total - cartList[indexItem].preco

            setCart(cartList)
            totalCarrinho(cartList)
            return
        }

        const removeItem = cart.filter(item => item.id !== produto.id)
        setCart(removeItem)
        totalCarrinho(removeItem)
    }

    function totalCarrinho(item: CartProps[]) {
        let carrinho = item
        let resultado = carrinho.reduce((acc, obj) => { return acc + obj.total }, 0)

        const valorFormatado = resultado.toLocaleString('pt-BR', {
            style: "currency",
            currency: "BRL"
        })

        setTotalValor(valorFormatado)
    }

    return (
        <CartContext.Provider value={{ cart, amount: cart.length, totalValor, handleAddCart, removerItem }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider