/**
 * seed.js — Populates MongoDB with the 12 PixelMart assets and an admin user
 * Run once: node seed.js
 */
require('dotenv').config()
const mongoose = require('mongoose')
const User     = require('./models/User')
const Asset    = require('./models/Asset')

const SEED_ASSETS = [
  { title:'Mobile App UI Design Kit',   category:'UI',        price:39, emoji:'🎨', color:'#7c3aed,#06b6d4', badge:'Trending', rating:4.9, sales:2841, version:'2.4.0', image:'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=600&h=380', tags:['Figma','Components','Dark Mode','Responsive'], description:'A comprehensive design system with 200+ hand-crafted components, 40 screen templates, and full Figma source. Ships in light and dark variants.', status:'live' },
  { title:'Modern Icon Pack',           category:'Icons',     price:19, emoji:'⚡', color:'#0891b2,#0e7490', badge:'New',      rating:4.7, sales:5210, version:'3.1.0', image:'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=380', tags:['SVG','Icon Font','Figma','6 Weights'], description:'Over 1,200 icons in six weights — thin, light, regular, bold, fill, and duotone. SVG, PNG, and icon font formats.', status:'live' },
  { title:'Animated Video Loops',       category:'Animation', price:59, emoji:'🎬', color:'#dc2626,#ea580c', badge:'Hot',      rating:4.8, sales:1430, version:'1.8.0', image:'https://images.unsplash.com/photo-1574717024453-354056aafa98?auto=format&fit=crop&q=80&w=600&h=380', tags:['Lottie','After Effects','60fps'], description:'60 seamlessly looping animation clips for UI transitions, loading states, and decorative effects.', status:'live' },
  { title:'Admin Dashboard UI Template',category:'UI',        price:49, emoji:'📊', color:'#7c3aed,#4f46e5', badge:null,       rating:4.8, sales:987,  version:'1.5.2', image:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=380', tags:['Dashboard','Charts','Figma','React'], description:'A fully-featured analytics dashboard with 80+ chart components, data tables, KPI cards, and sidebar navigation.', status:'live' },
  { title:'Modern Font Collection',     category:'Fonts',     price:29, emoji:'✍️', color:'#0d9488,#0891b2', badge:'Sale',     rating:4.6, sales:3200, version:'2.0.0', image:'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&q=80&w=600&h=380', tags:['Variable Font','WOFF2','OTF'], description:'Five variable fonts covering 400+ glyphs with full OpenType features. Includes WOFF2, OTF, and specimen PDF.', status:'live' },
  { title:'3D Design Elements Pack',   category:'3D',        price:79, emoji:'🌐', color:'#7c3aed,#db2777', badge:'Featured', rating:4.9, sales:621,  version:'1.2.0', image:'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=600&h=380', tags:['Blender','GLB','PNG','4K'], description:'48 high-res 3D objects in four lighting presets. PNG, GLB, and Blender source files included.', status:'live' },
  { title:'Glass Style UI Design Kit', category:'UI',        price:24, emoji:'💎', color:'#4f46e5,#7c3aed', badge:null,       rating:4.7, sales:1876, version:'1.3.1', image:'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=600&h=380', tags:['Glassmorphism','CSS','Tailwind'], description:'50+ glass-effect components, gradient mesh backgrounds, frosted card templates, and CSS utility classes.', status:'live' },
  { title:'Vintage Icon Collection',   category:'Icons',     price:14, emoji:'🔮', color:'#ea580c,#d97706', badge:'New',      rating:4.5, sales:4100, version:'1.1.0', image:'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&q=80&w=600&h=380', tags:['Pixel Art','Retro','SVG'], description:'500 pixel-art inspired icons in four sizes, SVG and PNG formats, with Figma component set.', status:'live' },
  { title:'Small UI Animations',       category:'Animation', price:44, emoji:'✨', color:'#0891b2,#7c3aed', badge:null,       rating:4.8, sales:890,  version:'2.2.0', image:'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600&h=380', tags:['Lottie','JSON','Micro-animations'], description:'100 lightweight Lottie micro-animations for button presses, toggles, empty states, and more.', status:'live' },
  { title:'Bright Color Theme Pack',   category:'UI',        price:12, emoji:'🌈', color:'#db2777,#8b5cf6', badge:null,       rating:4.4, sales:6700, version:'1.0.3', image:'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600&h=380', tags:['Color Palettes','CSS Variables','Tailwind'], description:'30 neon-inspired palettes with 10 shades each, WCAG ratios pre-calculated, CSS variables, and Figma styles.', status:'live' },
  { title:'Simple Line Icons Pack',    category:'Icons',     price:22, emoji:'🔷', color:'#0891b2,#06b6d4', badge:null,       rating:4.6, sales:2300, version:'3.0.1', image:'https://images.unsplash.com/photo-1545670723-196ed0954986?auto=format&fit=crop&q=80&w=600&h=380', tags:['Outline','SVG Sprite','React'], description:'800 clean outline icons on a 24px grid. SVG sprite, icon font, and React wrappers with TypeScript types.', status:'live' },
  { title:'3D Interior Scene Designs', category:'3D',        price:89, emoji:'🏠', color:'#7c3aed,#6d28d9', badge:'Featured', rating:4.9, sales:310,  version:'1.0.0', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=600&h=380', tags:['Isometric','Blender','4K','PNG'], description:'12 isometric room scenes at 4K resolution in PNG and editable Blender files. Lighting rigs included.', status:'live' },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB')

    // Create seed admin user (if not exists)
    let admin = await User.findOne({ email: 'admin@pixelmart.io' })
    if (!admin) {
      admin = await User.create({
        name: 'PixelMart Admin', email: 'admin@pixelmart.io',
        password: 'Admin@1234', role: 'admin', verified: true,
      })
      console.log('👤 Admin user created — email: admin@pixelmart.io | password: Admin@1234')
    }

    // Create a seed creator
    let creator = await User.findOne({ email: 'creator@pixelmart.io' })
    if (!creator) {
      creator = await User.create({
        name: 'DesignWave Studio', email: 'creator@pixelmart.io',
        password: 'Creator@1234', role: 'creator', verified: true,
      })
      console.log('🎨 Creator user created — email: creator@pixelmart.io | password: Creator@1234')
    }

    // Clear old assets
    await Asset.deleteMany({})
    console.log('🗑️  Cleared existing assets')

    // Insert fresh assets linked to seed creator
    const assets = await Asset.insertMany(
      SEED_ASSETS.map(a => ({ ...a, author: creator._id }))
    )
    console.log(`✅ Seeded ${assets.length} assets`)

    console.log('\n🎉 Seed complete! You can now start the server with: npm run dev\n')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seed()
