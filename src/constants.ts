import { Album, Card } from './types';

export const MOCK_ALBUMS: Album[] = [
  {
    id: 'album-1-std',
    eraId: 'era-1',
    versionName: '标准版',
    title: '[COLOR OUTSIDE THE LINES]',
    releaseDate: '2024-05-15',
    price: 180,
    sales: 1500000,
    globalHeat: 1200000,
    inclusions: ['小卡', '明信片', '贴纸', '海报'],
    coverImage: 'https://picsum.photos/seed/kpop1/600/600',
    configImage: 'https://picsum.photos/seed/config1/800/2000'
  },
  {
    id: 'album-1-ltd',
    eraId: 'era-1',
    versionName: '限量版',
    title: '[COLOR OUTSIDE THE LINES]',
    releaseDate: '2024-05-15',
    price: 220,
    sales: 500000,
    globalHeat: 800000,
    inclusions: ['独家小卡', '精装画册', '签名海报'],
    coverImage: 'https://picsum.photos/seed/kpop1-ltd/600/600',
    configImage: 'https://picsum.photos/seed/config1-ltd/800/2000'
  },
  {
    id: 'album-1-jwl',
    eraId: 'era-1',
    versionName: '珠宝盒版',
    title: '[COLOR OUTSIDE THE LINES]',
    releaseDate: '2024-05-15',
    price: 120,
    sales: 500000,
    globalHeat: 400000,
    inclusions: ['随机小卡', '歌词本'],
    coverImage: 'https://picsum.photos/seed/kpop1-jwl/600/600',
    configImage: 'https://picsum.photos/seed/config1-jwl/800/2000'
  },
  {
    id: 'album-2-std',
    eraId: 'era-2',
    versionName: '标准版',
    title: 'Versatile Soul',
    releaseDate: '2023-11-20',
    price: 165,
    sales: 1200000,
    globalHeat: 890000,
    inclusions: ['小卡', '明信片'],
    coverImage: 'https://picsum.photos/seed/kpop2/600/600',
    configImage: 'https://picsum.photos/seed/config2/800/2000'
  },
  {
    id: 'album-2-ltd',
    eraId: 'era-2',
    versionName: '限量版',
    title: 'Versatile Soul',
    releaseDate: '2023-11-20',
    price: 210,
    sales: 620000,
    globalHeat: 500000,
    inclusions: ['特别小卡', '写真集'],
    coverImage: 'https://picsum.photos/seed/kpop2-ltd/600/600',
    configImage: 'https://picsum.photos/seed/config2-ltd/800/2000'
  },
  {
    id: 'album-3-std',
    eraId: 'era-3',
    versionName: '标准版',
    title: 'Neon Nights',
    releaseDate: '2023-04-10',
    price: 150,
    sales: 1200000,
    globalHeat: 650000,
    inclusions: ['小卡', '贴纸'],
    coverImage: 'https://picsum.photos/seed/kpop3/600/600',
    configImage: 'https://picsum.photos/seed/config3/800/2000'
  }
];

export const MOCK_CARDS: Card[] = [
  {
    id: 'card-1',
    albumId: 'album-1-std',
    setName: 'PB Ver.',
    memberName: 'MINA',
    cardName: 'A版自拍',
    image: 'https://picsum.photos/seed/mina1/400/600',
    wantedHeat: 12400,
    totalHeat: 2458920,
    todayHeat: 12450
  },
  {
    id: 'card-2',
    albumId: 'album-1-std',
    setName: 'PB Ver.',
    memberName: 'HARU',
    cardName: '舞台抓拍',
    image: 'https://picsum.photos/seed/haru1/400/600',
    wantedHeat: 8920,
    totalHeat: 2446580,
    todayHeat: 8920
  },
  {
    id: 'card-3',
    albumId: 'album-1-ltd',
    setName: 'Limited',
    memberName: 'SOO',
    cardName: '水晶折射',
    image: 'https://picsum.photos/seed/soo1/400/600',
    wantedHeat: 6340,
    totalHeat: 2102340,
    todayHeat: 6340
  },
  {
    id: 'card-4',
    albumId: 'album-1-ltd',
    setName: 'Limited',
    memberName: 'JIA',
    cardName: '晨间私语',
    image: 'https://picsum.photos/seed/jia1/400/600',
    wantedHeat: 4200,
    totalHeat: 1890200,
    todayHeat: 4200
  },
  {
    id: 'card-5',
    albumId: 'album-1-std',
    setName: 'PB Ver.',
    memberName: 'REI',
    cardName: '冷都女孩',
    image: 'https://picsum.photos/seed/rei1/400/600',
    wantedHeat: 3810,
    totalHeat: 1540110,
    todayHeat: 3810
  }
];
