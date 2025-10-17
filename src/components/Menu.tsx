"use client"
import { useState, useContext } from "react"
import { CartContext } from '../contexts/Cart'
import { Lanches } from "../data/Lanches"
import Image from "next/image"
import { FaCartPlus } from "react-icons/fa6"
import { Produto } from "@/types/types"

const Menu = () => {
  const [filtroAtivo, setFiltroAtivo] = useState("all")

  const filtro = [
    { id: 'all', name: 'Todos' },
    { id: 'hamburguer', name: 'Hamburguer' },
    { id: 'trio', name: 'Trio' },
    { id: 'acai', name: 'Açaí' },
  ]

  const projetosFiltrados = Lanches.filter(project => {
    if (filtroAtivo === 'all') return true
    return project.categoria === filtroAtivo
  })

  function handleCartItem(produto: Produto) {
    handleAddCart(produto)
  }

  const { handleAddCart } = useContext(CartContext)


  return (

    < div className="w-full max-w-7xl mx-auto py-8 px-2" >
      <h2 className="text-3xl md:text-4xl font-bold">Menu</h2>

      <div className="flex flex-wrap gap-5 my-4">
        {filtro.map(filter => (
          <button
            key={filter.id}
            onClick={() => setFiltroAtivo(filter.id)}
            className={`px-8 py-3 rounded-lg transition-all duration-300 cursor-pointer ${filtroAtivo === filter.id
              ? 'bg-gradient-to-r from-red-600 to-red-950 text-white font-bold'
              : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
          >
            {filter.name}
          </button>
        ))}
      </div>
      {/* categorias */}

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
          {projetosFiltrados.map(project => (

            project.produtos.map(produto => (

              <div
                key={produto.id}
                className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all"
              >
                <div className="relative w-full h-64">
                  <Image
                    alt={produto.nome}
                    src={produto.image}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="px-4 py-4">
                  <h3 className="text-lg font-semibold text-black">
                    {produto.nome}
                  </h3>
                </div>

                <div className="px-4 pb-4 flex justify-between items-center">
                  <p className="text-lg font-semibold text-black">
                    R$ {produto.preco}
                  </p>

                  <button
                    className="text-lg font-semibold text-black p-1 cursor-pointer"
                    onClick={() => handleCartItem(produto)}
                  >
                    <FaCartPlus
                      size={24}
                      color="red"
                    />
                  </button>

                </div>
              </div>

            ))

          ))}
        </div>
      </div>
      {/* grid */}

    </ div>
  )
}

export default Menu
