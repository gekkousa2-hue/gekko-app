export interface User {
  id: string
  name: string
  username: string
  avatar: string
  isVerified?: boolean
}

export interface Story {
  id: string
  user: User
  viewed: boolean
}

export interface Comment {
  id: string
  user: User
  text: string
  timeAgo: string
}

export interface Post {
  id: string
  user: User
  image: string
  caption: string
  likes: number
  comments: Comment[]
  timeAgo: string
  location?: string
}

export interface ExploreCategory {
  id: string
  name: string
  nameUz: string
  image: string
  postCount: number
}

export const currentUser: User = {
  id: 'current',
  name: 'Sardor Alimov',
  username: 'sardor_alimov',
  avatar: '',
  isVerified: true,
}

export const users: User[] = [
  { id: '1', name: 'Ali Karimov', username: 'ali_karimov', avatar: '', isVerified: true },
  { id: '2', name: 'Dilshod Rahimov', username: 'dilshod_r', avatar: '' },
  { id: '3', name: 'Nigora Sultanova', username: 'nigora_s', avatar: '', isVerified: true },
  { id: '4', name: 'Jasur Toshmatov', username: 'jasur_t', avatar: '' },
  { id: '5', name: 'Malika Usmanova', username: 'malika_u', avatar: '', isVerified: true },
  { id: '6', name: 'Sherzod Mirzayev', username: 'sherzod_m', avatar: '' },
  { id: '7', name: 'Gulnora Abdullayeva', username: 'gulnora_a', avatar: '' },
  { id: '8', name: 'Bobur Nazarov', username: 'bobur_n', avatar: '' },
]

export const stories: Story[] = [
  { id: '1', user: users[0], viewed: false },
  { id: '2', user: users[1], viewed: false },
  { id: '3', user: users[2], viewed: false },
  { id: '4', user: users[3], viewed: true },
  { id: '5', user: users[4], viewed: false },
  { id: '6', user: users[5], viewed: true },
  { id: '7', user: users[6], viewed: true },
  { id: '8', user: users[7], viewed: false },
]

export const posts: Post[] = [
  {
    id: '1',
    user: users[0],
    image: '/images/registan.jpg',
    caption: "Registon maydoni - Samarqandning yuragi! Har safar bu yerga kelganimda hayratdan yoqamni ushlab qolaman. Ajdodlarimizning buyuk merosi! 🏛️",
    likes: 2847,
    comments: [
      { id: 'c1', user: users[2], text: "Juda chiroyli! Samarqand doim go'zal.", timeAgo: '2 soat' },
      { id: 'c2', user: users[4], text: "Voy, juda ajoyib surat! Qachon borgan edingiz?", timeAgo: '1 soat' },
      { id: 'c3', user: users[1], text: "Menga ham borishim kerak!", timeAgo: '45 min' },
    ],
    timeAgo: '3 soat oldin',
    location: 'Registon Maydoni, Samarqand',
  },
  {
    id: '2',
    user: users[2],
    image: '/images/plov.jpg',
    caption: "Bugungi osh - Toshkent palovi! Haqiqiy mazani faqat shu yerda topasiz. Kimni taklif qilaman? Yoqtirsangiz yozing! 🍚",
    likes: 4231,
    comments: [
      { id: 'c4', user: users[0], text: "Og'zim suvlandi! 😋", timeAgo: '5 soat' },
      { id: 'c5', user: users[3], text: "Retseptini ham yozsangiz!", timeAgo: '4 soat' },
    ],
    timeAgo: '6 soat oldin',
    location: 'Markaziy Bozor, Toshkent',
  },
  {
    id: '3',
    user: users[1],
    image: '/images/tashkent-city.jpg',
    caption: "Toshkent - zamonaviy shahar! Kechqurun shahar manzarasi hayratlanarli. Poytaxtimiz kundan kunga chiroyliroq bo'lmoqda! 🌇",
    likes: 1956,
    comments: [
      { id: 'c6', user: users[5], text: "Toshkent - eng yaxshi shahar!", timeAgo: '2 soat' },
      { id: 'c7', user: users[6], text: "Bu qayerdan suratga olingan?", timeAgo: '1 soat' },
    ],
    timeAgo: '8 soat oldin',
    location: 'Toshkent Shahri',
  },
  {
    id: '4',
    user: users[4],
    image: '/images/chorsu-bazaar.jpg',
    caption: "Chorsu bozori - Toshkentning qadimiy yuragi. Bu yerda hamma narsa topiladi: ziravorlar, mevalar, go'sht va boshqalar. Haqiqiy O'zbek bozori! 🛒",
    likes: 3102,
    comments: [
      { id: 'c8', user: users[7], text: "Bozorga borishni juda yaxshi ko'raman!", timeAgo: '3 soat' },
    ],
    timeAgo: '12 soat oldin',
    location: 'Chorsu Bozori, Toshkent',
  },
  {
    id: '5',
    user: users[3],
    image: '/images/chimgan.jpg',
    caption: "Chimgon tog'larida dam olish - tabiat qo'ynida haqiqiy hordiq. Toza havo, go'zal manzaralar va osoyishtalik. Hammaga tavsiya qilaman! ⛰️",
    likes: 2654,
    comments: [
      { id: 'c9', user: users[0], text: "Chimgon - eng sevimli joyim!", timeAgo: '6 soat' },
      { id: 'c10', user: users[2], text: "Qishda chang'i uchish ajoyib!", timeAgo: '5 soat' },
    ],
    timeAgo: '1 kun oldin',
    location: 'Chimgon, Toshkent viloyati',
  },
]

export const exploreCategories: ExploreCategory[] = [
  {
    id: '1',
    name: 'Restaurants',
    nameUz: 'Oshxonalar',
    image: '/images/plov.jpg',
    postCount: 1243,
  },
  {
    id: '2',
    name: 'Travel',
    nameUz: 'Sayohat',
    image: '/images/bukhara.jpg',
    postCount: 2891,
  },
  {
    id: '3',
    name: 'Sport',
    nameUz: 'Sport',
    image: '/images/sport.jpg',
    postCount: 876,
  },
]

export const profilePosts = [
  '/images/registan.jpg',
  '/images/tashkent-city.jpg',
  '/images/plov.jpg',
  '/images/chorsu-bazaar.jpg',
  '/images/chimgan.jpg',
  '/images/minor-mosque.jpg',
  '/images/bukhara.jpg',
  '/images/samsa.jpg',
  '/images/sport.jpg',
]

export const notifications = [
  { id: '1', user: users[0], type: 'like' as const, text: "postingizni yoqtirdi.", timeAgo: '5 min oldin', postImage: '/images/registan.jpg' },
  { id: '2', user: users[2], type: 'comment' as const, text: "izoh qoldirdi: \"Juda chiroyli!\"", timeAgo: '15 min oldin', postImage: '/images/plov.jpg' },
  { id: '3', user: users[1], type: 'follow' as const, text: "sizni kuzatishni boshladi.", timeAgo: '1 soat oldin' },
  { id: '4', user: users[4], type: 'like' as const, text: "postingizni yoqtirdi.", timeAgo: '2 soat oldin', postImage: '/images/tashkent-city.jpg' },
  { id: '5', user: users[3], type: 'comment' as const, text: "izoh qoldirdi: \"Ajoyib!\"", timeAgo: '3 soat oldin', postImage: '/images/chimgan.jpg' },
  { id: '6', user: users[5], type: 'follow' as const, text: "sizni kuzatishni boshladi.", timeAgo: '5 soat oldin' },
  { id: '7', user: users[6], type: 'like' as const, text: "postingizni yoqtirdi.", timeAgo: '8 soat oldin', postImage: '/images/chorsu-bazaar.jpg' },
  { id: '8', user: users[7], type: 'like' as const, text: "postingizni yoqtirdi.", timeAgo: '1 kun oldin', postImage: '/images/minor-mosque.jpg' },
]
