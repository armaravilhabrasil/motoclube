"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const galleryImages = [
    { src: "/1.webp", alt: "ABM Moto Club - Evento 1" },
    { src: "/2.webp", alt: "ABM Moto Club - Evento 2" },
    { src: "/3.webp", alt: "ABM Moto Club - Evento 3" },
    { src: "/4.webp", alt: "ABM Moto Club - Evento 4" },
    { src: "/5.webp", alt: "ABM Moto Club - Evento 5" },
    { src: "/6.webp", alt: "ABM Moto Club - Evento 6" },
    { src: "/7.webp", alt: "ABM Moto Club - Evento 7" },
    { src: "/8.webp", alt: "ABM Moto Club - Evento 8" },
    { src: "/9.webp", alt: "ABM Moto Club - Evento 9" },
    { src: "/10.webp", alt: "ABM Moto Club - Evento 10" },
    { src: "/11.webp", alt: "ABM Moto Club - Evento 11" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-orange-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <Image
                src="/LogoMotoClubSinFondo.webp"
                alt="ABM Moto Club Logo"
                width={60}
                height={60}
                className="rounded-full"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Associação de Bikers Motoclube
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="hover:text-orange-400 transition-colors duration-300">Início</a>
              <a href="#sobre" className="hover:text-orange-400 transition-colors duration-300">Sobre Nós</a>
              <a href="#galeria" className="hover:text-orange-400 transition-colors duration-300">Galeria</a>
              <a href="#valores" className="hover:text-orange-400 transition-colors duration-300">Valores</a>
              <a href="#contato" className="hover:text-orange-400 transition-colors duration-300">Contato</a>
            </div>
            <button
              className="md:hidden text-orange-400"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-orange-500/30">
            <div className="flex flex-col items-center py-4 gap-4">
              <a href="#inicio" className="hover:text-orange-400 transition-colors" onClick={() => setMenuOpen(false)}>Início</a>
              <a href="#sobre" className="hover:text-orange-400 transition-colors" onClick={() => setMenuOpen(false)}>Sobre Nós</a>
              <a href="#galeria" className="hover:text-orange-400 transition-colors" onClick={() => setMenuOpen(false)}>Galeria</a>
              <a href="#valores" className="hover:text-orange-400 transition-colors" onClick={() => setMenuOpen(false)}>Valores</a>
              <a href="#contato" className="hover:text-orange-400 transition-colors" onClick={() => setMenuOpen(false)}>Contato</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/1.webp"
            alt="ABM Background"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 pt-20">
          <div className="mb-8 animate-pulse">
            <Image
              src="/LogoMotoClubSinFondo.webp"
              alt="ABM Moto Club Logo"
              width={200}
              height={200}
              className="mx-auto drop-shadow-2xl"
              priority
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 bg-clip-text text-transparent">
              ABM
            </span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-white">
            Associação de Bikers Motoclube
          </h2>
          <p className="text-xl md:text-2xl text-zinc-300 mb-2">
            Capim Grosso - Bahia
          </p>
          <p className="text-lg text-orange-400 font-semibold mb-10">
            Irmandade sobre duas rodas 🏍️
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#sobre"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-bold text-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/30"
            >
              Conheça Nossa História
            </a>
            <a
              href="https://www.instagram.com/abm_capim_grosso_ba"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border-2 border-orange-500 rounded-full font-bold text-lg hover:bg-orange-500/20 transform hover:scale-105 transition-all duration-300"
            >
              📷 Siga no Instagram
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 via-transparent to-red-600/10"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Sobre Nós
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl"></div>
              <Image
                src="/2.webp"
                alt="ABM Moto Club"
                width={600}
                height={400}
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-zinc-300 leading-relaxed">
                A <strong className="text-orange-400">ABM - Associação de Bikers Motoclube</strong> é uma
                família unida pela paixão por motocicletas, nascida em Capim Grosso, Bahia.
              </p>
              <p className="text-lg text-zinc-300 leading-relaxed">
                Somos mais que um motoclube - somos uma irmandade que compartilha valores de
                <strong className="text-orange-400"> respeito, lealdade e liberdade</strong>.
                Unidos pelas estradas, construímos laços que vão além do asfalto.
              </p>
              <p className="text-lg text-zinc-300 leading-relaxed">
                Nossos encontros celebram a cultura motociclística, promovem a solidariedade
                e fortalecem os laços entre nossos membros e a comunidade.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-black text-orange-400">🏍️</div>
                  <p className="text-sm text-zinc-400 mt-1">Paixão</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-orange-400">🤝</div>
                  <p className="text-sm text-zinc-400 mt-1">Irmandade</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-orange-400">🛣️</div>
                  <p className="text-sm text-zinc-400 mt-1">Liberdade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="valores" className="py-24 px-4 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Nossos Valores
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-6">⚔️</div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Lealdade</h3>
              <p className="text-zinc-400">
                A lealdade é o alicerce da nossa irmandade. Somos fiéis uns aos outros,
                em qualquer estrada que a vida nos leve.
              </p>
            </div>
            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-6">🤝</div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Respeito</h3>
              <p className="text-zinc-400">
                Respeitamos cada membro, cada moto, cada história. O respeito mútuo
                fortalece nossa união e nossa comunidade.
              </p>
            </div>
            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-6">🦅</div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Liberdade</h3>
              <p className="text-zinc-400">
                A liberdade é nossa essência. Nas estradas encontramos a verdadeira
                expressão do espírito livre que nos une.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Galeria de Memórias
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full mb-4"></div>
            <p className="text-zinc-400 text-lg">Momentos que marcam nossa jornada</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-xl aspect-square cursor-pointer"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500 rounded-xl transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/5.webp"
            alt="ABM Background"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 via-red-600/20 to-orange-600/30"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Faça Parte da Nossa
            <span className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Irmandade
            </span>
          </h2>
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            Junte-se a nós e viva a experiência de fazer parte de uma família
            unida pela paixão por motocicletas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.instagram.com/abm_capim_grosso_ba"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-bold text-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/30 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Siga-nos no Instagram
            </a>
            <a
              href="#contato"
              className="px-8 py-4 bg-transparent border-2 border-orange-500 rounded-full font-bold text-lg hover:bg-orange-500/20 transform hover:scale-105 transition-all duration-300"
            >
              Entre em Contato
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 px-4 bg-zinc-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Entre em Contato
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 rounded-2xl border border-orange-500/20">
              <h3 className="text-2xl font-bold text-orange-400 mb-6">Localização</h3>
              <div className="space-y-4">
                <a
                  href="https://www.google.com/maps/place/Oliveira,+Capim+Grosso+-+Bah%C3%ADa,+44695-000,+Brasil/@-11.3834112,-40.008178,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID6kKzIpwE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAB5caB-MKvKz0zp0KRssHPRdWmTbyMGEC4G4fojd3IHQQLlz0M38h6l8Ld4cmVS0mgJJnC2Tc3amsb6S17tM5r4anPuKm_zd847hePTjy8uBviyTU9-jEt8F6XI7IitfKN3iO8XqTM9DWQ%3Dw203-h152-k-no!7i4128!8i3096!4m7!3m6!1s0x76cb4ed2839f341:0x806515673fcfac7e!8m2!3d-11.3834112!4d-40.008178!10e5!16s%2Fg%2F11b7xy4ms1?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center group-hover:bg-orange-500/40 transition-colors">
                    📍
                  </div>
                  <div>
                    <p className="text-white font-medium group-hover:text-orange-400 transition-colors">Oliveira, Capim Grosso</p>
                    <p className="text-zinc-400">Bahia, Brasil - CEP 44695-000</p>
                    <p className="text-orange-400 text-sm mt-1 group-hover:underline">Ver no Google Maps →</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 rounded-2xl border border-orange-500/20">
              <h3 className="text-2xl font-bold text-orange-400 mb-6">Redes Sociais</h3>
              <div className="space-y-4">
                <a
                  href="https://www.instagram.com/abm_capim_grosso_ba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium group-hover:text-orange-400 transition-colors">@abm_capim_grosso_ba</p>
                    <p className="text-zinc-400">Instagram</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-orange-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/LogoMotoClubSinFondo.webp"
                alt="ABM Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <p className="font-bold text-orange-400">ABM Moto Club</p>
                <p className="text-sm text-zinc-400">Capim Grosso - BA</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="#inicio" className="text-zinc-400 hover:text-orange-400 transition-colors">Início</a>
              <a href="#sobre" className="text-zinc-400 hover:text-orange-400 transition-colors">Sobre</a>
              <a href="#galeria" className="text-zinc-400 hover:text-orange-400 transition-colors">Galeria</a>
              <a href="#contato" className="text-zinc-400 hover:text-orange-400 transition-colors">Contato</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
            <p className="text-zinc-500 text-sm">
              © 2024 ABM - Associação de Bikers Motoclube. Todos os direitos reservados.
            </p>
            <p className="text-zinc-600 text-xs mt-2">
              Irmandade sobre duas rodas 🏍️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
