export type ResourceType = 'command' | 'intro' | 'mod' | 'skin' | 'map' | 'object' | 'image' | 'script' | 'vehicle';
export interface Resource {
  id: string;
  type: ResourceType;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  category: string;
  tags: string[];
  image: string;
  command?: string;
  syntax?: string;
  example?: string;
  permission?: string;
  author: string;
  downloads: number;
  views: number;
  createdAt: string;
  link?: string;
}

export const resources: Resource[] = [
  { id: 'givecash', type: 'command', title_ar: 'إعطاء نقود', title_en: 'Give Cash', description_ar: 'يمنح لاعباً مبلغاً محدداً من النقود.', description_en: 'Gives a player a specified amount of money.', category: 'admin', tags: ['money', 'admin'], image: '', command: '/givecash', syntax: '/givecash [player] [amount]', example: '/givecash CJ 5000', permission: 'Admin', author: 'CJ_Grove', downloads: 0, views: 1240, createdAt: '2025-02-20' },
  { id: 'goto', type: 'command', title_ar: 'انتقال إلى لاعب', title_en: 'Warp to Player', description_ar: 'ينقلك إلى موقع لاعب آخر.', description_en: 'Warps you to another player.', category: 'teleport', tags: ['teleport', 'admin'], image: '', command: '/goto', syntax: '/goto [player]', example: '/goto Ryder', permission: 'Admin', author: 'Ryder_LS', downloads: 0, views: 980, createdAt: '2025-02-19' },
  { id: 'car', type: 'command', title_ar: 'إنشاء مركبة', title_en: 'Create Vehicle', description_ar: 'ينشئ مركبة عند موقعك.', description_en: 'Spawns a vehicle at your location.', category: 'vehicle', tags: ['vehicle', 'admin'], image: '', command: '/car', syntax: '/car [model]', example: '/car infernus', permission: 'Admin', author: 'Sweet', downloads: 0, views: 2100, createdAt: '2025-02-18' },
  { id: 'fix', type: 'command', title_ar: 'إصلاح المركبة', title_en: 'Fix Vehicle', description_ar: 'يصلح المركبة التي تقودها.', description_en: 'Repairs the vehicle you are driving.', category: 'vehicle', tags: ['vehicle', 'repair'], image: '', command: '/fix', syntax: '/fix', example: '/fix', permission: 'Player', author: 'BigSmoke', downloads: 0, views: 1890, createdAt: '2025-02-17' },
  { id: 'weather', type: 'command', title_ar: 'تغيير الطقس', title_en: 'Set Weather', description_ar: 'يغيّر طقس السيرفر.', description_en: 'Changes the server weather.', category: 'server', tags: ['weather', 'server'], image: '', command: '/weather', syntax: '/weather [id]', example: '/weather 5', permission: 'Admin', author: 'OG_Loc', downloads: 0, views: 740, createdAt: '2025-02-16' },
  { id: 'intro-sunset', type: 'intro', title_ar: 'غروب لوس سانتوس', title_en: 'Los Santos Sunset', description_ar: 'مشهد سينمائي لغروب الشمس.', description_en: 'A cinematic Los Santos sunset.', category: 'cinematic', tags: ['sunset', 'cinematic'], image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=80', author: 'Catalina', downloads: 1200, views: 2400, createdAt: '2025-02-20', link: 'https://example.com/download' },
  { id: 'mod-graphics', type: 'mod', title_ar: 'تحسين الرسوميات', title_en: 'HD Graphics Pack', description_ar: 'حزمة لتحسين تفاصيل الرسوميات.', description_en: 'A pack that enhances graphics detail.', category: 'mods', tags: ['graphics', 'hd'], image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80', author: 'CJ_Grove', downloads: 3100, views: 5200, createdAt: '2025-02-19', link: 'https://example.com/download' },
  { id: 'skin-cj', type: 'skin', title_ar: 'سكن CJ محسّن', title_en: 'Improved CJ Skin', description_ar: 'نسخة محسّنة من سكن CJ.', description_en: 'An improved version of the CJ skin.', category: 'skins', tags: ['cj', 'skin'], image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1000&q=80', author: 'Ryder_LS', downloads: 1800, views: 3200, createdAt: '2025-02-18', link: 'https://example.com/download' },
  { id: 'map-race', type: 'map', title_ar: 'حلبة سباق', title_en: 'Race Track', description_ar: 'خريطة حلبة سباق مخصصة.', description_en: 'A custom race track map.', category: 'maps', tags: ['race', 'track'], image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80', author: 'WuZiMu', downloads: 1800, views: 3200, createdAt: '2025-02-17', link: 'https://example.com/download' },
];

export const categoryLabels: Record<string, { ar: string; en: string }> = {
  admin: { ar: 'إدارة', en: 'Admin' }, teleport: { ar: 'انتقال', en: 'Teleport' },
  vehicle: { ar: 'مركبات', en: 'Vehicles' }, server: { ar: 'سيرفر', en: 'Server' },
  cinematic: { ar: 'سينمائي', en: 'Cinematic' }, mods: { ar: 'مودات', en: 'Mods' },
  skins: { ar: 'سكنات', en: 'Skins' }, maps: { ar: 'خرائط', en: 'Maps' },
};
