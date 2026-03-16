export type Plan = 'free' | 'pro';

export interface User {
  id: string;
  name: string;
  email: string;
  restaurantName: string;
  plan: Plan;
  avatar?: string;
  createdAt: string;
}

export type MenuItemTag = 'vegan' | 'vegetarian' | 'glutenFree' | 'spicy' | 'new' | 'popular';

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  image?: string;
  tags: MenuItemTag[];
  allergens: string[];
  available: boolean;
  categoryId: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  emoji?: string;
  items: MenuItem[];
  order: number;
}

export interface Menu {
  id: string;
  name: string;
  description?: string;
  slug: string;
  userId: string;
  categories: MenuCategory[];
  primaryColor: string;
  logoUrl?: string;
  active: boolean;
  views: number;
  scans: number;
  createdAt: string;
  updatedAt: string;
}

export interface DailyStats {
  date: string;
  views: number;
  scans: number;
}

export const mockUser: User = {
  id: 'user_1',
  name: 'Maria Silva',
  email: 'maria@cafebonito.pt',
  restaurantName: 'Café Bonito',
  plan: 'free',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  createdAt: '2024-01-15',
};

export const mockMenus: Menu[] = [
  {
    id: 'menu_1',
    name: 'Menu Principal',
    description: 'O nosso menu completo com entradas, pratos principais e sobremesas',
    slug: 'cafe-bonito',
    userId: 'user_1',
    primaryColor: '#f97316',
    logoUrl: undefined,
    active: true,
    views: 1247,
    scans: 342,
    createdAt: '2024-01-20',
    updatedAt: '2024-03-10',
    categories: [
      {
        id: 'cat_1',
        name: 'Pequeno-almoço',
        emoji: '🌅',
        order: 1,
        items: [
          {
            id: 'item_1',
            categoryId: 'cat_1',
            name: 'Torrada com Manteiga',
            description: 'Pão de forma tostado com manteiga artesanal',
            price: 1.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop',
            tags: ['vegetarian'],
            allergens: ['gluten', 'lactose'],
            available: true,
          },
          {
            id: 'item_2',
            categoryId: 'cat_1',
            name: 'Croissant de Amêndoa',
            description: 'Croissant folhado com recheio de creme de amêndoa',
            price: 2.8,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
            tags: ['vegetarian', 'popular'],
            allergens: ['gluten', 'lactose', 'nuts'],
            available: true,
          },
          {
            id: 'item_3',
            categoryId: 'cat_1',
            name: 'Açaí Bowl',
            description: 'Açaí fresco com frutas da época, granola e mel',
            price: 6.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
            tags: ['vegan', 'new'],
            allergens: ['nuts'],
            available: true,
          },
        ],
      },
      {
        id: 'cat_2',
        name: 'Cafetaria',
        emoji: '☕',
        order: 2,
        items: [
          {
            id: 'item_4',
            categoryId: 'cat_2',
            name: 'Espresso',
            description: 'Café espresso tradicional, torra média',
            price: 0.9,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop',
            tags: ['vegan', 'popular'],
            allergens: [],
            available: true,
          },
          {
            id: 'item_5',
            categoryId: 'cat_2',
            name: 'Galão',
            description: 'Café com leite vaporizado em copo alto',
            price: 1.4,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
            tags: ['vegetarian'],
            allergens: ['lactose'],
            available: true,
          },
          {
            id: 'item_6',
            categoryId: 'cat_2',
            name: 'Matcha Latte',
            description: 'Chá matcha premium com leite de aveia',
            price: 3.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&h=300&fit=crop',
            tags: ['vegan', 'new'],
            allergens: [],
            available: true,
          },
        ],
      },
      {
        id: 'cat_3',
        name: 'Almoço',
        emoji: '🍽️',
        order: 3,
        items: [
          {
            id: 'item_7',
            categoryId: 'cat_3',
            name: 'Salada Caesar com Frango',
            description: 'Alface romana, frango grelhado, croutons, parmesão e molho caesar',
            price: 9.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
            tags: ['popular'],
            allergens: ['gluten', 'lactose', 'eggs'],
            available: true,
          },
          {
            id: 'item_8',
            categoryId: 'cat_3',
            name: 'Bowl Vegano',
            description: 'Quinoa, grão-de-bico assado, abacate, tomate cereja e tahini',
            price: 10.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
            tags: ['vegan', 'glutenFree', 'popular'],
            allergens: ['sesame'],
            available: true,
          },
          {
            id: 'item_9',
            categoryId: 'cat_3',
            name: 'Sopa do Dia',
            description: 'Sopa caseira com pão artesanal',
            price: 4.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
            tags: ['vegetarian'],
            allergens: ['gluten'],
            available: true,
          },
        ],
      },
      {
        id: 'cat_4',
        name: 'Sobremesas',
        emoji: '🍰',
        order: 4,
        items: [
          {
            id: 'item_10',
            categoryId: 'cat_4',
            name: 'Pastel de Nata',
            description: 'Pastel de nata tradicional português, polvilhado com canela',
            price: 1.2,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
            tags: ['vegetarian', 'popular'],
            allergens: ['gluten', 'lactose', 'eggs'],
            available: true,
          },
          {
            id: 'item_11',
            categoryId: 'cat_4',
            name: 'Cheesecake de Frutos Vermelhos',
            description: 'Cheesecake cremoso com coulis de frutos vermelhos frescos',
            price: 4.5,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
            tags: ['vegetarian'],
            allergens: ['gluten', 'lactose', 'eggs'],
            available: true,
          },
          {
            id: 'item_12',
            categoryId: 'cat_4',
            name: 'Tarte de Chocolate',
            description: 'Tarte intensa de chocolate 70% com flor de sal',
            price: 4.0,
            currency: 'EUR',
            image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop',
            tags: ['vegetarian', 'new'],
            allergens: ['gluten', 'lactose', 'eggs'],
            available: true,
          },
        ],
      },
    ],
  },
];

export const mockStats = {
  totalViews: 1247,
  activeMenus: 1,
  totalItems: 12,
  scansToday: 18,
  viewsChange: +12.5,
  scansChange: +8.3,
};

export const mockDailyStats: DailyStats[] = [
  { date: 'Mar 10', views: 145, scans: 42 },
  { date: 'Mar 11', views: 132, scans: 38 },
  { date: 'Mar 12', views: 168, scans: 51 },
  { date: 'Mar 13', views: 155, scans: 44 },
  { date: 'Mar 14', views: 189, scans: 58 },
  { date: 'Mar 15', views: 201, scans: 63 },
  { date: 'Mar 16', views: 178, scans: 55 },
];

export const mockHourlyStats = [
  { hour: '8h', views: 12 },
  { hour: '9h', views: 28 },
  { hour: '10h', views: 35 },
  { hour: '11h', views: 42 },
  { hour: '12h', views: 89 },
  { hour: '13h', views: 112 },
  { hour: '14h', views: 78 },
  { hour: '15h', views: 45 },
  { hour: '16h', views: 38 },
  { hour: '17h', views: 52 },
  { hour: '18h', views: 67 },
  { hour: '19h', views: 88 },
  { hour: '20h', views: 73 },
  { hour: '21h', views: 45 },
  { hour: '22h', views: 22 },
];

export const mockTopItems = [
  { name: 'Pastel de Nata', views: 312, percentage: 100 },
  { name: 'Bowl Vegano', views: 278, percentage: 89 },
  { name: 'Espresso', views: 251, percentage: 80 },
  { name: 'Croissant de Amêndoa', views: 198, percentage: 63 },
  { name: 'Salada Caesar', views: 167, percentage: 53 },
];

export const mockRecentActivity = [
  { id: '1', type: 'view', message: 'Menu Principal foi visualizado', time: '2 min atrás' },
  { id: '2', type: 'scan', message: 'QR code lido na Mesa 4', time: '5 min atrás' },
  { id: '3', type: 'view', message: 'Menu Principal foi visualizado', time: '12 min atrás' },
  { id: '4', type: 'scan', message: 'QR code lido na Entrada', time: '18 min atrás' },
  { id: '5', type: 'view', message: 'Menu Principal foi visualizado', time: '25 min atrás' },
];
