import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Truck, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const produtos = [
  { id: 1, nome: "SUPEIRAS", preco: 99.9, imagem: "https://via.placeholder.com/200" },
  { id: 2, nome: "ESQUEIROS", preco: 149.9, imagem: "https://via.placeholder.com/200" },
  { id: 3, nome: "PITEIRAS", preco: 79.9, imagem: "https://via.placeholder.com/200" },
];

export default function LojaDropshipping() {
  const [carrinho, setCarrinho] = useState([]);

  const adicionarAoCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
  };

  return (
    <div className="bg-gray-50 text-gray-800">
      <header className="flex justify-between items-center p-6 bg-white shadow sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Minha Loja</h1>
        <nav>
          <ul className="flex gap-6">
            <li><a href="#produtos" className="hover:text-blue-500">Produtos</a></li>
            <li><a href="#beneficios" className="hover:text-blue-500">Benefícios</a></li>
            <li><a href="#contato" className="hover:text-blue-500">Contato</a></li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-blue-600" />
          <span>{carrinho.length}</span>
        </div>
      </header>

      <section className="bg-blue-600 text-white text-center py-20">
        <motion.h2 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold mb-4">
          Ofertas Exclusivas para Você!
        </motion.h2>
        <p className="mb-6">Produtos de alta qualidade com frete grátis para todo o Brasil.</p>
        <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg">
          <a href="#produtos">Ver Produtos</a>
        </button>
      </section>

      <section id="produtos" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-10">Nossos Produtos</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {produtos.map((p) => (
            <div key={p.id} className="rounded-2xl shadow-lg p-6 text-center bg-white">
              <img src={p.imagem} alt={p.nome} className="mx-auto mb-4" />
              <h4 className="font-semibold text-lg">{p.nome}</h4>
              <p className="text-xl font-bold mb-4">R$ {p.preco.toFixed(2)}</p>
              <button onClick={() => adicionarAoCarrinho(p)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                Comprar
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="beneficios" className="bg-gray-100 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-10">Por que comprar conosco?</h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <Truck className="mx-auto mb-2 text-blue-600" />
            <h4 className="text-xl font-semibold mb-2">Frete Grátis</h4>
            <p>Entrega para todo o Brasil sem custo adicional.</p>
          </div>
          <div>
            <ShieldCheck className="mx-auto mb-2 text-blue-600" />
            <h4 className="text-xl font-semibold mb-2">Pagamento Seguro</h4>
            <p>Checkout 100% protegido e confiável.</p>
          </div>
          <div>
            <Star className="mx-auto mb-2 text-blue-600" />
            <h4 className="text-xl font-semibold mb-2">Garantia</h4>
            <p>Devolução garantida em até 7 dias após a compra.</p>
          </div>
        </div>
      </section>

      <footer id="contato" className="bg-blue-600 text-white text-center py-10">
        <p className="mb-2">📧 contato@minhaloja.com</p>
        <p>📱 Siga-nos nas redes sociais</p>
      </footer>
    </div>
  );
}