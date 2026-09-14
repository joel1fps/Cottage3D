import letra from '../assets/products/letra-personalizada.webp'
import buu from '../assets/products/majin-buu.webp'
import spider from '../assets/products/homem-aranha.webp'
import chaveiro from '../assets/products/chaveiro-personalizado.webp'
import charizard from '../assets/products/charizard.webp'
import zoro from '../assets/products/zoro.webp'
import sonic1 from '../assets/products/sonic-1.webp'
import sonic2 from '../assets/products/sonic-2.webp'
import sonic3 from '../assets/products/sonic-3.webp'
import colete from '../assets/products/chaveiro-colete-refletivo.webp'
import direito from '../assets/products/chaveiro-direito.webp'

import deadpool from '../assets/products/chaveiro-deadpool.webp'
import flamengo from '../assets/products/chaveiro-flamengo.webp'
import gta6 from '../assets/products/chaveiro-gta6.webp'
import tnt from '../assets/products/chaveiro-tnt.webp'
import corinthians1 from '../assets/products/chaveiro-corinthians-1.webp'
import corinthians2 from '../assets/products/chaveiro-corinthians-2.webp'
import curso1 from '../assets/products/chaveiro-curso-1.webp'
import curso2 from '../assets/products/chaveiro-curso-2.webp'
import curso3 from '../assets/products/chaveiro-curso-3.webp'
import curso4 from '../assets/products/chaveiro-curso-4.webp'
import casteloHarryPotter from '../assets/products/castelo-harry-potter.webp'
import luffy from '../assets/products/luffy.webp'
import placaNfc from '../assets/products/placa-nfc.webp'
import tagNfcInstagram from '../assets/products/tag-nfc-instagram.webp'
import saoMiguel1 from '../assets/products/sao-miguel-1.webp'
import saoMiguel2 from '../assets/products/sao-miguel-2.webp'
import saoMiguel3 from '../assets/products/sao-miguel-3.webp'
import saoMiguel4 from '../assets/products/sao-miguel-4.webp'

export const products = [
  {
    id: 'letra-personalizada',
    slug: 'letra-personalizada',
    name: 'Letra personalizada',
    category: 'Personalizados',
    image: letra,
    eyebrow: 'Peça personalizada',
    priceLabel: 'Sob consulta',
    description:
      'Peça decorativa personalizada em impressão 3D. O nome, a composição visual, as cores e o tamanho são definidos no orçamento.',
    details: ['Personalização sob medida', 'Cores sob consulta', 'Tamanho sob consulta'],
    featured: true,
  },
  {
    id: 'majin-buu',
    slug: 'majin-buu-dragon-ball-z',
    name: 'Majin Buu — Dragon Ball Z',
    category: 'Colecionáveis',
    image: buu,
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável em impressão 3D inspirada em Majin Buu. Consulte disponibilidade, dimensões e opções de acabamento.',
    details: ['Colecionável', 'Acabamento colorido', 'Disponibilidade sob consulta'],
    featured: true,
  },
  {
    id: 'homem-aranha',
    slug: 'homem-aranha',
    name: 'Homem-Aranha',
    category: 'Colecionáveis',
    image: spider,
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável em impressão 3D inspirada no Homem-Aranha. Consulte tamanho, disponibilidade e acabamento.',
    details: ['Colecionável', 'Impressão 3D', 'Tamanho sob consulta'],
    featured: true,
  },
  {
    id: 'chaveiro-personalizado',
    slug: 'chaveiro-personalizado',
    name: 'Chaveiro personalizado',
    category: 'Chaveiros',
    image: chaveiro,
    eyebrow: 'Pequenos detalhes',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro produzido em impressão 3D. Modelos, cores e quantidade podem ser combinados diretamente no orçamento.',
    details: ['Personalizável', 'Opções de cor', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'charizard',
    slug: 'charizard-pokemon',
    name: 'Charizard — Pokémon',
    category: 'Colecionáveis',
    image: charizard,
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável em impressão 3D inspirada em Charizard. Consulte disponibilidade, dimensões e acabamento.',
    details: ['Colecionável', 'Impressão 3D', 'Disponibilidade sob consulta'],
    featured: true,
  },
  {
    id: 'zoro',
    slug: 'zoro-one-piece',
    name: 'Zoro — One Piece',
    category: 'Colecionáveis',
    image: zoro,
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável em impressão 3D inspirada em Zoro. Consulte tamanho, disponibilidade e opções de acabamento.',
    details: ['Colecionável', 'Acabamento colorido', 'Tamanho sob consulta'],
    featured: true,
  },
  {
    id: 'sonic',
    slug: 'sonic-the-hedgehog',
    name: 'Sonic — Sonic the Hedgehog',
    category: 'Colecionáveis',
    image: sonic1,
    images: [sonic1, sonic2, sonic3],
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável em impressão 3D inspirada em Sonic, com acabamento colorido. Consulte dimensões, disponibilidade e prazo de produção.',
    details: ['Colecionável', 'Galeria com 3 fotos reais', 'Disponibilidade sob consulta'],
    featured: true,
  },
  {
    id: 'chaveiro-colete-refletivo',
    slug: 'chaveiro-colete-refletivo',
    name: 'Chaveiro colete refletivo',
    category: 'Chaveiros',
    image: colete,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro em impressão 3D no formato de colete refletivo, produzido em duas cores. Consulte quantidade, tamanho e disponibilidade.',
    details: ['Chaveiro em impressão 3D', 'Peça em duas cores', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-direito',
    slug: 'chaveiro-direito',
    name: 'Chaveiro Direito',
    category: 'Chaveiros',
    image: direito,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro em impressão 3D com composição temática de Direito e símbolo da balança. Consulte cores, quantidade e disponibilidade.',
    details: ['Chaveiro temático', 'Impressão 3D', 'Cores sob consulta'],
    featured: false,
  },

  {
    id: 'sao-miguel-arcanjo',
    slug: 'sao-miguel-arcanjo',
    name: 'São Miguel Arcanjo',
    category: 'Decoração',
    image: saoMiguel1,
    images: [saoMiguel1, saoMiguel2, saoMiguel3, saoMiguel4],
    eyebrow: 'Peça decorativa',
    priceLabel: 'Sob consulta',
    description:
      'Peça decorativa religiosa em impressão 3D, com espada, escudo e asas em acabamento dourado. Consulte disponibilidade, dimensões e prazo de produção.',
    details: ['Galeria com 4 fotos reais', 'Acabamento em duas cores', 'Tamanho sob consulta'],
    featured: true,
  },
  {
    id: 'chaveiro-deadpool',
    slug: 'chaveiro-deadpool',
    name: 'Chaveiro Deadpool',
    category: 'Chaveiros',
    image: deadpool,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro temático produzido em impressão 3D. Consulte cores, quantidade, disponibilidade e prazo de produção.',
    details: ['Chaveiro temático', 'Impressão 3D', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-flamengo',
    slug: 'chaveiro-flamengo',
    name: 'Chaveiro Flamengo',
    category: 'Chaveiros',
    image: flamengo,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro temático do Flamengo produzido em impressão 3D. Consulte quantidade, acabamento e disponibilidade.',
    details: ['Chaveiro temático', 'Impressão 3D', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-gta-6',
    slug: 'chaveiro-gta-6',
    name: 'Chaveiro GTA 6',
    category: 'Chaveiros',
    image: gta6,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro temático inspirado em GTA 6, produzido em impressão 3D. Consulte cores, quantidade e disponibilidade.',
    details: ['Chaveiro temático', 'Impressão 3D', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-tnt',
    slug: 'chaveiro-tnt',
    name: 'Chaveiro TNT',
    category: 'Chaveiros',
    image: tnt,
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro temático em formato TNT produzido em impressão 3D. Consulte quantidade, cores e disponibilidade.',
    details: ['Chaveiro temático', 'Impressão 3D', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-corinthians',
    slug: 'chaveiro-corinthians',
    name: 'Chaveiro Corinthians',
    category: 'Chaveiros',
    image: corinthians1,
    images: [corinthians1, corinthians2],
    eyebrow: 'Chaveiro temático',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro temático do Corinthians produzido em impressão 3D. Consulte quantidade, acabamento e disponibilidade.',
    details: ['Galeria com 2 fotos reais', 'Impressão 3D', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'chaveiro-curso-personalizado',
    slug: 'chaveiro-curso-personalizado',
    name: 'Chaveiro do seu curso',
    category: 'Chaveiros',
    image: curso1,
    images: [curso1, curso2, curso3, curso4],
    eyebrow: 'Chaveiro personalizado',
    priceLabel: 'Sob consulta',
    description:
      'Chaveiro personalizado com tema de curso ou profissão. Consulte modelos disponíveis, cores, quantidade e personalização.',
    details: ['Galeria com 4 fotos reais', 'Personalizável', 'Quantidade sob consulta'],
    featured: true,
  },
  {
    id: 'castelo-harry-potter',
    slug: 'castelo-harry-potter',
    name: 'Castelo Harry Potter',
    category: 'Colecionáveis',
    image: casteloHarryPotter,
    eyebrow: 'Peça decorativa',
    priceLabel: 'Sob consulta',
    description:
      'Peça decorativa inspirada no universo de Harry Potter, produzida em impressão 3D. Consulte dimensões, acabamento e disponibilidade.',
    details: ['Peça decorativa', 'Impressão 3D', 'Tamanho sob consulta'],
    featured: true,
  },
  {
    id: 'luffy-one-piece',
    slug: 'luffy-one-piece',
    name: 'Luffy — One Piece',
    category: 'Colecionáveis',
    image: luffy,
    eyebrow: 'Colecionável',
    priceLabel: 'Sob consulta',
    description:
      'Peça colecionável inspirada em Luffy, de One Piece. Consulte dimensões, acabamento e disponibilidade.',
    details: ['Colecionável', 'Impressão 3D', 'Disponibilidade sob consulta'],
    featured: true,
  },
  {
    id: 'placa-nfc-personalizada',
    slug: 'placa-nfc-personalizada',
    name: 'Placa NFC personalizada',
    category: 'Personalizados',
    image: placaNfc,
    eyebrow: 'Personalizado',
    priceLabel: 'Sob consulta',
    description:
      'Placa personalizada com área para NFC, pensada para apresentação de informações ou acesso rápido a um link configurado no pedido.',
    details: ['Personalização sob consulta', 'Uso com NFC', 'Configuração definida no orçamento'],
    featured: true,
  },
  {
    id: 'tag-nfc-instagram',
    slug: 'tag-nfc-instagram',
    name: 'Tag NFC para Instagram',
    category: 'Personalizados',
    image: tagNfcInstagram,
    eyebrow: 'Personalizado',
    priceLabel: 'Sob consulta',
    description:
      'Tag personalizada com NFC para direcionamento ao Instagram. Identidade, acabamento e configuração são definidos no orçamento.',
    details: ['Personalizável', 'Uso com NFC', 'Configuração sob consulta'],
    featured: true,
  },
]

export const categories = ['Todos', ...new Set(products.map((product) => product.category))]
