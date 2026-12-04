import deadpool from '../assets/products/chaveiro-deadpool.webp'
import flamengo from '../assets/products/chaveiro-flamengo.webp'
import curso1 from '../assets/products/chaveiro-curso-enfermagem.webp'
import curso2 from '../assets/products/chaveiro-curso-direito.webp'
import curso3 from '../assets/products/chaveiro-curso-nutricao.webp'
import curso4 from '../assets/products/chaveiro-curso-pedagogia.webp'
import curso5 from '../assets/products/chaveiro-curso-agronomia.webp'
import gta6 from '../assets/products/chaveiro-gta6.webp'
import tnt from '../assets/products/chaveiro-tnt.webp'
import corinthians1 from '../assets/products/mascote-corinthians-costas.webp'
import corinthians2 from '../assets/products/mascote-corinthians-frente.webp'
import dino from '../assets/products/chaveiro-dinossauro-flexivel.webp'
import castelo from '../assets/products/castelo-harry-potter.webp'
import luffy from '../assets/products/luffy.webp'
import placaNfc from '../assets/products/placa-nfc.webp'
import portaPolaroid from '../assets/products/porta-polaroid.webp'
import tagNfc from '../assets/products/tag-nfc-instagram.webp'
import saoMiguel1 from '../assets/products/sao-miguel-1.jpg'
import saoMiguel2 from '../assets/products/sao-miguel-2.jpg'
import saoMiguel3 from '../assets/products/sao-miguel-3.jpg'
import saoMiguel4 from '../assets/products/sao-miguel-4.jpg'
import mario from '../assets/products/chaveiro-mario.webp'
import colete2 from '../assets/products/chaveiro-colete-refletivo-2.webp'
import camisa from '../assets/products/chaveiro-camisa-brasil.webp'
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
import miniJesus from '../assets/products/natal-mini-jesus.webp'
import presepioArco from '../assets/products/natal-presepio-arco.webp'
import bandejaArvores from '../assets/products/natal-bandeja-arvores.webp'
import sagradaFamilia1 from '../assets/products/natal-sagrada-familia-arvore.webp'
import sagradaFamilia2 from '../assets/products/natal-sagrada-familia-feliz-natal.webp'
import felizNatal1 from '../assets/products/natal-feliz-natal-arvore.webp'
import felizNatal2 from '../assets/products/natal-feliz-natal-noel.webp'
import felizNatal3 from '../assets/products/natal-feliz-natal-noel-boneco.webp'
import trioNatal from '../assets/products/natal-trio-noel-neve-arvore.webp'
import portaJoia1 from '../assets/products/porta-joia-1.webp'
import portaJoia2 from '../assets/products/porta-joia-2.webp'
import portaJoia3 from '../assets/products/porta-joia-3.webp'
import suporteCelular1 from '../assets/products/suporte-celular-1.webp'
import suporteCelular2 from '../assets/products/suporte-celular-2.webp'
import suporteCelular3 from '../assets/products/suporte-celular-3.webp'
import suporteCelular4 from '../assets/products/suporte-celular-4.webp'
import dispenser1 from '../assets/products/dispenser-algodao-1.webp'
import dispenser2 from '../assets/products/dispenser-algodao-2.webp'
import dispenser3 from '../assets/products/dispenser-algodao-3.webp'
import dispenser4 from '../assets/products/dispenser-algodao-4.webp'
import portaOculos1 from '../assets/products/porta-oculos-1.webp'
import portaOculos2 from '../assets/products/porta-oculos-2.webp'
import suporteGpu1 from '../assets/products/suporte-gpu-1.webp'
import suporteGpu2 from '../assets/products/suporte-gpu-2.webp'

// ORDEM DE CHEGADA: produto novo entra sempre no FIM desta lista.
// O site mostra a lista de trás para frente (productsNewestFirst),
// então o último produto adicionado aparece primeiro na home e no catálogo.
export const products = [
  {
    "id": "sao-miguel-arcanjo",
    "slug": "sao-miguel-arcanjo",
    "name": "São Miguel Arcanjo",
    "category": "Religiosos",
    "eyebrow": "Religiosos",
    "priceLabel": "Sob consulta",
    "description": "Imagem de São Miguel Arcanjo em impressão 3D, com acabamento branco e detalhes dourados nas asas, espada e escudo. Consulte dimensões, disponibilidade e prazo de produção.",
    "details": [
        "Acabamento branco e dourado",
        "Galeria com 4 fotos",
        "Dimensões sob consulta"
    ],
    "featured": false,
    image: saoMiguel1,
    images: [saoMiguel1, saoMiguel2, saoMiguel3, saoMiguel4],
    imageFit: 'contain'
  },
  {
    "id": "chaveiro-deadpool",
    "slug": "chaveiro-deadpool",
    "name": "Chaveiro Deadpool",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Chaveiro inspirado no Deadpool, com detalhes em vermelho e preto. Consulte quantidade, tamanho e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: deadpool
  },
  {
    "id": "chaveiro-flamengo",
    "slug": "chaveiro-flamengo",
    "name": "Chaveiro Flamengo",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Chaveiro com escudo do Flamengo em vermelho e preto. Consulte tamanho, quantidade e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: flamengo
  },
  {
    "id": "chaveiros-de-cursos",
    "slug": "chaveiros-de-cursos",
    "name": "Chaveiros de cursos",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Modelos de Enfermagem, Direito, Nutrição, Pedagogia e Agronomia. Consulte opções de curso, cores e quantidade para sua turma.",
    "details": [
        "Galeria com 5 modelos",
        "Cores sob consulta",
        "Quantidade sob consulta"
    ],
    "featured": false,
    image: curso1,
    images: [curso1, curso2, curso3, curso4, curso5],
    imageFit: 'contain'
  },
  {
    "id": "chaveiro-gta6",
    "slug": "chaveiro-gta6",
    "name": "Chaveiro GTA VI",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Chaveiro inspirado no logo de GTA VI. Consulte dimensões, quantidade e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: gta6
  },
  {
    "id": "chaveiro-tnt",
    "slug": "chaveiro-tnt",
    "name": "Chaveiro TNT",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Chaveiro em formato de bloco TNT, com visual em vermelho, branco e preto. Consulte quantidade e tamanho.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: tnt,
    imageFit: 'contain'
  },
  {
    "id": "mascote-corinthians",
    "slug": "mascote-corinthians",
    "name": "Mascote do Corinthians",
    "category": "Colecionáveis",
    "eyebrow": "Colecionáveis",
    "priceLabel": "Sob consulta",
    "description": "Peça colecionável do mascote do Corinthians com uniforme do time. Veja os detalhes da frente e das costas nas fotos e consulte tamanho e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: corinthians2,
    images: [corinthians2, corinthians1]
  },
  {
    "id": "chaveiro-dinossauro-flexivel",
    "slug": "chaveiro-dinossauro-flexivel",
    "name": "Chaveiro dinossauro flexível",
    "category": "Chaveiros",
    "eyebrow": "Chaveiros",
    "priceLabel": "Sob consulta",
    "description": "Chaveiro de dinossauro com estrutura articulada. Consulte cores, tamanho e quantidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: dino,
    imageFit: 'contain'
  },
  {
    "id": "castelo-harry-potter",
    "slug": "castelo-harry-potter",
    "name": "Castelo de Hogwarts — Harry Potter",
    "category": "Colecionáveis",
    "eyebrow": "Colecionáveis",
    "priceLabel": "Sob consulta",
    "description": "Peça decorativa em impressão 3D inspirada no castelo de Hogwarts, com torres e detalhes arquitetônicos. Consulte dimensões e acabamento.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: castelo,
    imageFit: 'contain'
  },
  {
    "id": "luffy-one-piece",
    "slug": "luffy-one-piece",
    "name": "Luffy — One Piece",
    "category": "Colecionáveis",
    "eyebrow": "Colecionáveis",
    "priceLabel": "Sob consulta",
    "description": "Peça colecionável inspirada em Luffy, com chapéu de palha e acabamento colorido. Consulte dimensões e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: luffy
  },
  {
    "id": "placa-nfc",
    "slug": "placa-nfc",
    "name": "Placa NFC para avaliações",
    "category": "NFC",
    "eyebrow": "NFC",
    "priceLabel": "Sob consulta",
    "description": "Placa de mesa para direcionar clientes à página de avaliações por aproximação NFC. Consulte personalização, configuração do link e compatibilidade.",
    "details": [
        "Uso com celular compatível com NFC",
        "Configuração sob consulta",
        "Personalização sob consulta"
    ],
    "featured": false,
    image: placaNfc,
    imageFit: 'contain'
  },
  {
    "id": "porta-polaroid",
    "slug": "porta-polaroid",
    "name": "Porta Polaroid coração",
    "category": "Decoração",
    "eyebrow": "Decoração",
    "priceLabel": "Sob consulta",
    "description": "Suporte em formato de coração para exibir fotos no estilo Polaroid. Consulte dimensões, cores e disponibilidade.",
    "details": [
        "Impressão 3D",
        "Tamanho sob consulta",
        "Disponibilidade sob consulta"
    ],
    "featured": false,
    image: portaPolaroid,
    imageFit: 'contain'
  },
  {
    "id": "tag-nfc-instagram",
    "slug": "tag-nfc-instagram",
    "name": "Tag NFC Instagram",
    "category": "NFC",
    "eyebrow": "NFC",
    "priceLabel": "Sob consulta",
    "description": "Tag em formato de chaveiro para compartilhar um perfil do Instagram por aproximação. Consulte cores, configuração e compatibilidade.",
    "details": [
        "Uso com celular compatível com NFC",
        "Configuração do perfil sob consulta",
        "Cores sob consulta"
    ],
    "featured": false,
    image: tagNfc,
    imageFit: 'contain'
  },
  {
    id: 'chaveiro-mario', slug: 'chaveiro-mario', name: 'Chaveiro Mario',
    category: 'Chaveiros', image: mario, eyebrow: 'Chaveiro temático', priceLabel: 'Sob consulta',
    description: 'Chaveiro em impressão 3D inspirado no Mario. Consulte tamanho, quantidade e disponibilidade.',
    details: ['Impressão 3D', 'Acabamento colorido', 'Quantidade sob consulta'], featured: false,
  },
  {
    id: 'chaveiro-camisa-brasil', slug: 'chaveiro-camisa-brasil', name: 'Chaveiro camisa do Brasil',
    category: 'Chaveiros', image: camisa, eyebrow: 'Chaveiro personalizado', priceLabel: 'Sob consulta',
    description: 'Chaveiro em formato de camisa nas cores do Brasil. Consulte opções de nome, número, tamanho e quantidade.',
    details: ['Personalização sob consulta', 'Cores do Brasil', 'Quantidade sob consulta'], featured: false,
  },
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
    images: [colete, colete2],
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
    id: 'porta-joia',
    slug: 'porta-joia',
    name: 'Porta-joia',
    category: 'Decoração',
    image: portaJoia1,
    images: [portaJoia1, portaJoia2, portaJoia3],
    eyebrow: 'Decoração',
    priceLabel: 'Sob consulta',
    description:
      'Bandeja decorativa em impressão 3D com borda canelada, para guardar anéis, brincos, relógio e chaves na penteadeira, no criado-mudo ou na entrada de casa. Consulte cores e disponibilidade.',
    details: ['Impressão 3D', 'Borda canelada', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'suporte-celular-chaveiro',
    slug: 'suporte-celular-chaveiro',
    name: 'Chaveiro suporte de celular',
    category: 'Chaveiros',
    image: suporteCelular1,
    images: [suporteCelular1, suporteCelular2, suporteCelular3, suporteCelular4],
    imageFit: 'contain',
    eyebrow: 'Chaveiro 3 em 1',
    priceLabel: 'Sob consulta',
    description:
      'Suporte de celular dobrável em impressão 3D que fica no chaveiro e ainda funciona como abridor de lata. Apoia o celular na mesa para vídeos e chamadas. Consulte cores e quantidade.',
    details: ['Suporte, chaveiro e abridor de lata', 'Dobrável', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'dispenser-algodao',
    slug: 'dispenser-algodao',
    name: 'Dispenser de algodão',
    category: 'Decoração',
    image: dispenser1,
    images: [dispenser1, dispenser2, dispenser3, dispenser4],
    imageFit: 'contain',
    eyebrow: 'Organização',
    priceLabel: 'Sob consulta',
    description:
      'Porta-algodão em impressão 3D com tampa e textura canelada, no estilo japandi, para deixar a bancada do banheiro organizada. Consulte cores e disponibilidade.',
    details: ['Impressão 3D', 'Com tampa', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'porta-oculos-carro',
    slug: 'porta-oculos-carro',
    name: 'Porta-óculos para carro',
    category: 'Utilidades',
    image: portaOculos1,
    images: [portaOculos1, portaOculos2],
    imageFit: 'contain',
    eyebrow: 'Para o carro',
    priceLabel: 'Sob consulta',
    description:
      'Suporte em impressão 3D que prende no quebra-sol do carro e deixa os óculos sempre à mão. Consulte cores e disponibilidade.',
    details: ['Prende no quebra-sol', 'Impressão 3D', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'suporte-gpu',
    slug: 'suporte-gpu',
    name: 'Suporte de GPU',
    category: 'Utilidades',
    image: suporteGpu1,
    images: [suporteGpu1, suporteGpu2],
    eyebrow: 'Setup gamer',
    priceLabel: 'Sob consulta',
    description:
      'Suporte em impressão 3D que apoia a placa de vídeo e evita que ela envergue dentro do gabinete. Disponível em verde ou vermelho. Consulte disponibilidade.',
    details: ['Para placa de vídeo', 'Verde ou vermelho', 'Disponibilidade sob consulta'],
    featured: false,
  },
  {
    id: 'mini-jesus',
    slug: 'mini-jesus',
    name: 'Mini Jesus',
    category: 'Religiosos',
    image: miniJesus,
    imageFit: 'contain',
    eyebrow: 'Religiosos',
    priceLabel: 'Sob consulta',
    description:
      'Miniatura de Jesus em impressão 3D, entregue em embalagem individual para presentear e levar sempre com você. Consulte quantidade para lembrancinhas e disponibilidade.',
    details: ['Impressão 3D', 'Embalagem individual', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'bandeja-arvores-de-natal',
    slug: 'bandeja-arvores-de-natal',
    name: 'Bandejas árvore de Natal',
    category: 'Natal',
    image: bandejaArvores,
    imageFit: 'contain',
    eyebrow: 'Natal',
    priceLabel: 'Sob consulta',
    description:
      'Bandejas em formato de árvore de Natal, nas cores vermelho e verde, para decorar a mesa e organizar enfeites e pequenos objetos. Consulte cores e quantidade.',
    details: ['Impressão 3D', 'Vermelho e verde', 'Quantidade sob consulta'],
    featured: false,
  },
  {
    id: 'sagrada-familia-natal',
    slug: 'sagrada-familia-natal',
    name: 'Sagrada Família de Natal',
    category: 'Natal',
    image: sagradaFamilia1,
    images: [sagradaFamilia1, sagradaFamilia2],
    imageFit: 'contain',
    eyebrow: 'Natal',
    priceLabel: 'Sob consulta',
    description:
      'Sagrada Família em impressão 3D sobre bandeja decorativa, combinada com árvore de Natal ou com o letreiro Feliz Natal. Consulte combinações, cores e disponibilidade.',
    details: ['Galeria com 2 combinações', 'Impressão 3D', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'feliz-natal-decorativo',
    slug: 'feliz-natal-decorativo',
    name: 'Feliz Natal decorativo',
    category: 'Natal',
    image: felizNatal1,
    images: [felizNatal1, felizNatal2, felizNatal3],
    imageFit: 'contain',
    eyebrow: 'Natal',
    priceLabel: 'Sob consulta',
    description:
      'Letreiro Feliz Natal com floco de neve sobre bandeja decorativa, combinado com árvore, Papai Noel ou boneco de neve. Consulte combinações, cores e disponibilidade.',
    details: ['Galeria com 3 combinações', 'Impressão 3D', 'Cores sob consulta'],
    featured: false,
  },
  {
    id: 'trio-natalino',
    slug: 'trio-natalino',
    name: 'Trio natalino',
    category: 'Natal',
    image: trioNatal,
    imageFit: 'contain',
    eyebrow: 'Natal',
    priceLabel: 'Sob consulta',
    description:
      'Boneco de neve, árvore de Natal e Papai Noel em impressão 3D, reunidos em uma bandeja decorativa. Consulte cores e disponibilidade.',
    details: ['Impressão 3D', 'Bandeja decorativa', 'Disponibilidade sob consulta'],
    featured: false,
  },
  {
    id: 'presepio-com-arco',
    slug: 'presepio-com-arco',
    name: 'Presépio com arco',
    category: 'Natal',
    image: presepioArco,
    imageFit: 'contain',
    eyebrow: 'Natal',
    priceLabel: 'Sob consulta',
    description:
      'Presépio em impressão 3D com arco texturizado e estrela, reunindo a Sagrada Família, os reis magos e os animais. Consulte cores, tamanho e disponibilidade.',
    details: ['Impressão 3D', 'Acabamento bege', 'Tamanho sob consulta'],
    featured: false,
  },
]

// Mais novos primeiro: usado na home e no catálogo.
export const productsNewestFirst = [...products].reverse()

// As categorias seguem a mesma ordem: a que recebeu produto mais recente vem primeiro.
export const categories = ['Todos', ...new Set(productsNewestFirst.map((product) => product.category))]
