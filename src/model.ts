export type Page = 'home' | 'diary' | 'album' | 'anniversary' | 'wishes' | 'settings'
export type Mood = '心动' | '开心' | '平静' | '想念'
export interface Entry { id: string; title: string; content: string; date: string; mood: Mood; image: string; location: string; author: string; favorite: boolean }
export interface Photo { id: string; image: string; caption: string; date: string; location: string }
export interface Anniversary { id: string; title: string; date: string; yearly: boolean; emoji: string }
export interface Wish { id: string; title: string; category: string; done: boolean }
export interface Profile { siteName: string; name1: string; name2: string; startDate: string; motto: string; theme: 'rose' | 'sage'; cover: string }
export interface AppData { version: 1; profile: Profile; entries: Entry[]; photos: Photo[]; anniversaries: Anniversary[]; wishes: Wish[] }
export const uid = () => crypto.randomUUID()
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
export const imagePath = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`
export const parseDate = (date: string) => new Date(`${date}T12:00:00`)
export const dateText = (date: string) => parseDate(date).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })
export const daysBetween = (a: string, b: string) => Math.round((Date.UTC(...parts(b)) - Date.UTC(...parts(a))) / 86400000)
function parts(value: string): [number, number, number] { const [y,m,d] = value.split('-').map(Number); return [y,m-1,d] }
export function countdown(event: Anniversary) {
  if (!event.yearly) return daysBetween(today(), event.date)
  const now = parseDate(today()); const target = parseDate(event.date)
  target.setFullYear(now.getFullYear())
  if (target < now) target.setFullYear(now.getFullYear()+1)
  return daysBetween(today(), `${target.getFullYear()}-${String(target.getMonth()+1).padStart(2,'0')}-${String(target.getDate()).padStart(2,'0')}`)
}
export function seedData(): AppData {
  const shifted = (days: number) => { const d=parseDate(today()); d.setDate(d.getDate()+days); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
  return {
    version: 1,
    profile: { siteName: '我们的小日子', name1: '小宇', name2: '小满', startDate: '2024-05-20', motto: '世界很大，幸福很小，有你刚刚好。', theme: 'rose', cover: '' },
    entries: [
      { id: 'sample-1', title: '和你一起，把日子过慢一点', content: '周末没有安排什么特别的事。走进街角的咖啡店，点了两杯拿铁，坐在窗边看人来人往。\n\n你说，这样待着就很好。\n我也是。原来最喜欢的风景，是抬起头时，刚好看见你。', date: shifted(-1), mood: '开心', image: imagePath('coffee'), location: '街角咖啡店', author: '小满', favorite: true },
      { id: 'sample-2', title: '收集一场属于我们的日落', content: '今天的天空像一封温柔的情书。我们沿着湖边走了很久，一起等到了落日。\n\n希望以后的每一个黄昏，都有你在身边。', date: shifted(-4), mood: '心动', image: imagePath('sunset'), location: '湖边散步', author: '小宇', favorite: false },
      { id: 'sample-3', title: '没有节日，也可以有花', content: '下班回来的路上，看到了这一束花。\n\n不是为了什么特别的日子，只是觉得，你看到一定会开心。生活里那些微小的欢喜，都想和你分享。', date: shifted(-8), mood: '想念', image: imagePath('flowers'), location: '回家的路上', author: '小宇', favorite: true },
    ],
    photos: [
      { id:'photo-1', image:imagePath('lake'), caption:'想和你住进这片风景里', date:shifted(-32), location:'山间的湖' },
      { id:'photo-2', image:imagePath('sea'), caption:'海风替我说喜欢你', date:shifted(-21), location:'一起去看海' },
      { id:'photo-3', image:imagePath('coffee'), caption:'两杯咖啡，一个下午', date:shifted(-1), location:'街角咖啡店' },
      { id:'photo-4', image:imagePath('flowers'), caption:'把春天送给你', date:shifted(-8), location:'日常的小浪漫' },
      { id:'photo-5', image:imagePath('sunset'), caption:'今天的日落，有你', date:shifted(-4), location:'我们的秘密基地' },
    ],
    anniversaries: [
      { id:'ann-1', title:'在一起纪念日', date:'2024-05-20', yearly:true, emoji:'💞' },
      { id:'ann-2', title:'小满的生日', date:'2000-12-22', yearly:true, emoji:'🎂' },
      { id:'ann-3', title:'下一次旅行', date:shifted(28), yearly:false, emoji:'✈️' },
    ],
    wishes: [
      { id:'wish-1', title:'一起去海边看一次日出', category:'旅行', done:false },
      { id:'wish-2', title:'做一顿只属于我们的晚餐', category:'日常', done:true },
      { id:'wish-3', title:'拍一组属于我们的胶片照片', category:'浪漫', done:false },
      { id:'wish-4', title:'养一盆植物，看它慢慢长大', category:'日常', done:false },
      { id:'wish-5', title:'去陌生的城市，漫无目的地散步', category:'旅行', done:false },
      { id:'wish-6', title:'写一封给一年后彼此的信', category:'浪漫', done:true },
    ],
  }
}

let database: Promise<IDBDatabase> | undefined
function db() {
  if (!database) database = new Promise((resolve,reject) => {
    const request=indexedDB.open('us-and-days',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('journal')
    request.onsuccess=()=>resolve(request.result)
    request.onerror=()=>{ database=undefined; reject(request.error) }
  })
  return database
}
export async function loadData(): Promise<AppData | undefined> {
  const database=await db()
  return new Promise((resolve,reject)=>{ const req=database.transaction('journal').objectStore('journal').get('data'); req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error) })
}
export async function saveData(value: AppData) {
  const database=await db()
  return new Promise<void>((resolve,reject)=>{const transaction=database.transaction('journal','readwrite'); transaction.objectStore('journal').put(value,'data'); transaction.oncomplete=()=>resolve(); transaction.onerror=()=>reject(transaction.error)})
}
const isDate = (x: unknown) => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && !Number.isNaN(parseDate(x).getTime())
const isString = (x: unknown) => typeof x === 'string'
const safeImage = (x: unknown) => isString(x) && (x === '' || /^data:image\/(jpeg|png|webp);base64,/.test(x as string) || /^(\.\/|\/)?images\/[a-z-]+\.jpg$/.test(x as string))
export function validateImport(input: unknown): AppData {
  if (!input || typeof input!=='object') throw new Error('这不是有效的备份文件')
  const d=input as AppData
  if(d.version!==1 || !d.profile || ![d.entries,d.photos,d.anniversaries,d.wishes].every(Array.isArray)) throw new Error('备份格式不正确，请选择本站导出的 JSON 文件')
  const p=d.profile
  if(![p.siteName,p.name1,p.name2,p.motto].every(isString) || !isDate(p.startDate) || !['rose','sage'].includes(p.theme) || !safeImage(p.cover)) throw new Error('备份中的资料不完整')
  if(d.entries.some(e=>!e || ![e.id,e.title,e.content,e.location,e.author].every(isString) || !isDate(e.date) || !['心动','开心','平静','想念'].includes(e.mood) || !safeImage(e.image) || typeof e.favorite!=='boolean')) throw new Error('备份中的日记格式不正确')
  if(d.photos.some(e=>!e || ![e.id,e.caption,e.location].every(isString) || !isDate(e.date) || !safeImage(e.image))) throw new Error('备份中的照片格式不正确')
  if(d.anniversaries.some(e=>!e || ![e.id,e.title,e.emoji].every(isString) || !isDate(e.date) || typeof e.yearly!=='boolean')) throw new Error('备份中的纪念日格式不正确')
  if(d.wishes.some(e=>!e || ![e.id,e.title,e.category].every(isString) || typeof e.done!=='boolean')) throw new Error('备份中的心愿格式不正确')
  return d
}
export async function readImage(file: File): Promise<string> {
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('请选择 JPG、PNG 或 WebP 图片')
  if(file.size>20*1024*1024) throw new Error('请使用 20 MB 以内的图片')
  const url=URL.createObjectURL(file)
  try {
    const image=new Image(); image.src=url; await image.decode()
    const scale=Math.min(1,1600/image.width,1600/image.height)
    const canvas=document.createElement('canvas'); canvas.width=Math.round(image.width*scale); canvas.height=Math.round(image.height*scale)
    canvas.getContext('2d')!.drawImage(image,0,0,canvas.width,canvas.height)
    return canvas.toDataURL('image/jpeg',0.84)
  } finally { URL.revokeObjectURL(url) }
}
