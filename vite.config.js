import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Custom plugin to duplicate index.html to 404.html and generate pre-rendered static route directories for GitHub Pages HTTP 200 OK
function githubPagesSpaPlugin() {
  return {
    name: 'github-pages-spa-prerender',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      const notFoundPath = path.join(distDir, '404.html')

      if (!fs.existsSync(indexPath)) return;

      // 1. Generate 404.html for SPA fallback
      fs.copyFileSync(indexPath, notFoundPath)
      console.log('✓ Successfully generated 404.html for GitHub Pages SPA routing.')

      // 2. Pre-generate static route files for both /en and /id so search crawlers receive HTTP 200 OK directly with native SEO meta tags
      const rawHtml = fs.readFileSync(indexPath, 'utf-8')

      const routes = [
        // ==================== HOMEPAGE ====================
        {
          route: '/en',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en',
          alternateEn: 'https://axeonsoft.com/en',
          alternateId: 'https://axeonsoft.com/id',
          title: 'Axeonsoft - Digital Solutions Partner for Growing Businesses',
          description: 'Axeonsoft builds high-performance business websites, digital product catalogs, automated booking systems, scalable ecommerce stores, and social media scheduling workflows.',
          keywords: 'digital solutions partner, business website design, website catalog, online booking system, spree commerce ecommerce, social media management, axeonsoft'
        },
        {
          route: '/id',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id',
          alternateEn: 'https://axeonsoft.com/en',
          alternateId: 'https://axeonsoft.com/id',
          title: 'Axeonsoft - Mitra Solusi Digital Bisnis & UMKM | Website, Booking & Ecommerce',
          description: 'Axeonsoft membantu bisnis dan UMKM membangun website profesional, katalog produk digital, sistem booking online, toko online ecommerce, dan otomasi media sosial.',
          keywords: 'mitra solusi digital, jasa website bisnis, katalog website produk, sistem booking online, pembuatan toko online, manajemen media sosial, axeonsoft'
        },

        // ==================== SOLUTION 1: WEBSITE CATALOG ====================
        {
          route: '/en/solutions/website-catalog',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateEn: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateId: 'https://axeonsoft.com/id/solutions/website-catalog',
          title: 'Website Catalog Solution - Showcase Your Business & Products | Axeonsoft',
          description: 'Showcase your company profile, services, and product catalog online. Clean responsive navigation, category filters, and direct WhatsApp inquiry channels for growing businesses.',
          keywords: 'website catalog, business catalog website, digital product catalog, company profile website, online catalog for smb, product showcase website'
        },
        {
          route: '/en/catalog',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateEn: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateId: 'https://axeonsoft.com/id/solutions/website-catalog',
          title: 'Website Catalog Solution - Showcase Your Business & Products | Axeonsoft',
          description: 'Showcase your company profile, services, and product catalog online. Clean responsive navigation, category filters, and direct WhatsApp inquiry channels for growing businesses.',
          keywords: 'website catalog, business catalog website, digital product catalog, company profile website, online catalog for smb, product showcase website'
        },
        {
          route: '/id/solutions/website-catalog',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/website-catalog',
          alternateEn: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateId: 'https://axeonsoft.com/id/solutions/website-catalog',
          title: 'Jasa Website Katalog Produk & Profil Bisnis | Axeonsoft',
          description: 'Tampilkan profil perusahaan, portofolio layanan, dan katalog produk bisnis Anda secara online dengan navigasi responsif, filter kategori, dan tombol inquiry WhatsApp langsung.',
          keywords: 'jasa website katalog, website katalog produk, profil bisnis online, katalog digital umkm, website katalog perusahaan, showcase produk online'
        },
        {
          route: '/id/catalog',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/website-catalog',
          alternateEn: 'https://axeonsoft.com/en/solutions/website-catalog',
          alternateId: 'https://axeonsoft.com/id/solutions/website-catalog',
          title: 'Jasa Website Katalog Produk & Profil Bisnis | Axeonsoft',
          description: 'Tampilkan profil perusahaan, portofolio layanan, dan katalog produk bisnis Anda secara online dengan navigasi responsif, filter kategori, dan tombol inquiry WhatsApp langsung.',
          keywords: 'jasa website katalog, website katalog produk, profil bisnis online, katalog digital umkm, website katalog perusahaan, showcase produk online'
        },

        // ==================== SOLUTION 2: ONLINE BOOKING ====================
        {
          route: '/en/solutions/online-booking',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateEn: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateId: 'https://axeonsoft.com/id/solutions/online-booking',
          title: 'Online Booking System - Appointment Scheduling Software | Axeonsoft',
          description: 'Streamline appointment management for salons, clinics, barbershops, and service businesses with structured online scheduling and admin approval workflows.',
          keywords: 'online booking system, appointment scheduling software, reservation management, salon booking, clinic appointment system, service scheduling app'
        },
        {
          route: '/en/booking',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateEn: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateId: 'https://axeonsoft.com/id/solutions/online-booking',
          title: 'Online Booking System - Appointment Scheduling Software | Axeonsoft',
          description: 'Streamline appointment management for salons, clinics, barbershops, and service businesses with structured online scheduling and admin approval workflows.',
          keywords: 'online booking system, appointment scheduling software, reservation management, salon booking, clinic appointment system, service scheduling app'
        },
        {
          route: '/id/solutions/online-booking',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/online-booking',
          alternateEn: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateId: 'https://axeonsoft.com/id/solutions/online-booking',
          title: 'Sistem Booking Online - Aplikasi Reservasi Janji Temu & Jadwal | Axeonsoft',
          description: 'Permudah pengelolaan janji temu dan reservasi pelanggan untuk salon, klinik kecantikan, barbershop, dan bisnis jasa dengan sistem booking online dan persetujuan admin.',
          keywords: 'sistem booking online, aplikasi reservasi bisnis, software janji temu online, booking salon online, jadwal reservasi klinik, sistem booking indonesia'
        },
        {
          route: '/id/booking',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/online-booking',
          alternateEn: 'https://axeonsoft.com/en/solutions/online-booking',
          alternateId: 'https://axeonsoft.com/id/solutions/online-booking',
          title: 'Sistem Booking Online - Aplikasi Reservasi Janji Temu & Jadwal | Axeonsoft',
          description: 'Permudah pengelolaan janji temu dan reservasi pelanggan untuk salon, klinik kecantikan, barbershop, dan bisnis jasa dengan sistem booking online dan persetujuan admin.',
          keywords: 'sistem booking online, aplikasi reservasi bisnis, software janji temu online, booking salon online, jadwal reservasi klinik, sistem booking indonesia'
        },

        // ==================== SOLUTION 3: ECOMMERCE ====================
        {
          route: '/en/solutions/ecommerce',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateEn: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateId: 'https://axeonsoft.com/id/solutions/ecommerce',
          title: 'Ecommerce Website Development - Spree Commerce Stores | Axeonsoft',
          description: 'Sell products online with a modular, battle-tested e-commerce solution powered by Spree Commerce, featuring responsive catalog, shopping cart, and order management.',
          keywords: 'ecommerce website development, spree commerce store, online shop builder, multi-product ecommerce, custom ecommerce solutions, digital retail store'
        },
        {
          route: '/en/ecommerce',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateEn: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateId: 'https://axeonsoft.com/id/solutions/ecommerce',
          title: 'Ecommerce Website Development - Spree Commerce Stores | Axeonsoft',
          description: 'Sell products online with a modular, battle-tested e-commerce solution powered by Spree Commerce, featuring responsive catalog, shopping cart, and order management.',
          keywords: 'ecommerce website development, spree commerce store, online shop builder, multi-product ecommerce, custom ecommerce solutions, digital retail store'
        },
        {
          route: '/id/solutions/ecommerce',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/ecommerce',
          alternateEn: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateId: 'https://axeonsoft.com/id/solutions/ecommerce',
          title: 'Jasa Pembuatan Website Toko Online Ecommerce - Spree Commerce | Axeonsoft',
          description: 'Bawa bisnis Anda berjualan online dengan website ecommerce handal berbasis Spree Commerce. Dilengkapi keranjang belanja, checkout instan, dan manajemen pesanan.',
          keywords: 'jasa pembuatan toko online, website ecommerce indonesia, spree commerce store, bikin website jualan online, platform toko online profesional'
        },
        {
          route: '/id/ecommerce',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/ecommerce',
          alternateEn: 'https://axeonsoft.com/en/solutions/ecommerce',
          alternateId: 'https://axeonsoft.com/id/solutions/ecommerce',
          title: 'Jasa Pembuatan Website Toko Online Ecommerce - Spree Commerce | Axeonsoft',
          description: 'Bawa bisnis Anda berjualan online dengan website ecommerce handal berbasis Spree Commerce. Dilengkapi keranjang belanja, checkout instan, dan manajemen pesanan.',
          keywords: 'jasa pembuatan toko online, website ecommerce indonesia, spree commerce store, bikin website jualan online, platform toko online profesional'
        },

        // ==================== SOLUTION 4: SOCIAL MEDIA ====================
        {
          route: '/en/solutions/social-media',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/social-media',
          alternateEn: 'https://axeonsoft.com/en/solutions/social-media',
          alternateId: 'https://axeonsoft.com/id/solutions/social-media',
          title: 'Social Media Management & Publishing - Content Scheduling via Postiz | Axeonsoft',
          description: 'Plan, schedule, and automate social media publishing across Instagram and YouTube with a modern workflow powered by Postiz.',
          keywords: 'social media management, content scheduling tool, postiz social publishing, automated social media, instagram youtube scheduler'
        },
        {
          route: '/en/social-media',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/solutions/social-media',
          alternateEn: 'https://axeonsoft.com/en/solutions/social-media',
          alternateId: 'https://axeonsoft.com/id/solutions/social-media',
          title: 'Social Media Management & Publishing - Content Scheduling via Postiz | Axeonsoft',
          description: 'Plan, schedule, and automate social media publishing across Instagram and YouTube with a modern workflow powered by Postiz.',
          keywords: 'social media management, content scheduling tool, postiz social publishing, automated social media, instagram youtube scheduler'
        },
        {
          route: '/id/solutions/social-media',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/social-media',
          alternateEn: 'https://axeonsoft.com/en/solutions/social-media',
          alternateId: 'https://axeonsoft.com/id/solutions/social-media',
          title: 'Jasa Kelola & Penjadwalan Konten Media Sosial - Postiz | Axeonsoft',
          description: 'Rencanakan dan jadwalkan postingan Instagram & YouTube bisnis Anda secara otomatis dari satu kalender konten terpadu berbasis Postiz.',
          keywords: 'jasa kelola sosial media, manajemen media sosial, penjadwalan konten otomatis, postiz indonesia, kalender konten instagram, posting youtube otomatis'
        },
        {
          route: '/id/social-media',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/solutions/social-media',
          alternateEn: 'https://axeonsoft.com/en/solutions/social-media',
          alternateId: 'https://axeonsoft.com/id/solutions/social-media',
          title: 'Jasa Kelola & Penjadwalan Konten Media Sosial - Postiz | Axeonsoft',
          description: 'Rencanakan dan jadwalkan postingan Instagram & YouTube bisnis Anda secara otomatis dari satu kalender konten terpadu berbasis Postiz.',
          keywords: 'jasa kelola sosial media, manajemen media sosial, penjadwalan konten otomatis, postiz indonesia, kalender konten instagram, posting youtube otomatis'
        },

        // ==================== COMPANY: ABOUT US ====================
        {
          route: '/en/about-us',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/about-us',
          alternateEn: 'https://axeonsoft.com/en/about-us',
          alternateId: 'https://axeonsoft.com/id/about-us',
          title: 'About Axeonsoft - Engineering & Digital Solutions Partner',
          description: 'Learn about Axeonsoft\'s mission, engineering philosophy, and values in empowering growing businesses with reliable, scalable digital solutions.',
          keywords: 'about axeonsoft, digital solutions company, business technology partner, software solutions indonesia, web engineering agency'
        },
        {
          route: '/en/why-us',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/about-us',
          alternateEn: 'https://axeonsoft.com/en/about-us',
          alternateId: 'https://axeonsoft.com/id/about-us',
          title: 'About Axeonsoft - Engineering & Digital Solutions Partner',
          description: 'Learn about Axeonsoft\'s mission, engineering philosophy, and values in empowering growing businesses with reliable, scalable digital solutions.',
          keywords: 'about axeonsoft, digital solutions company, business technology partner, software solutions indonesia, web engineering agency'
        },
        {
          route: '/id/about-us',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/about-us',
          alternateEn: 'https://axeonsoft.com/en/about-us',
          alternateId: 'https://axeonsoft.com/id/about-us',
          title: 'Tentang Axeonsoft - Mitra Solusi Teknologi & Transformasi Digital',
          description: 'Kenali profil Axeonsoft, filosofi rekayasa teknologi, dan komitmen kami dalam mendampingi pertumbuhan bisnis melalui solusi digital yang terbukti praktis dan handal.',
          keywords: 'tentang axeonsoft, profil axeonsoft, digital agency jakarta indonesia, mitra teknologi bisnis, software house indonesia'
        },
        {
          route: '/id/why-us',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/about-us',
          alternateEn: 'https://axeonsoft.com/en/about-us',
          alternateId: 'https://axeonsoft.com/id/about-us',
          title: 'Tentang Axeonsoft - Mitra Solusi Teknologi & Transformasi Digital',
          description: 'Kenali profil Axeonsoft, filosofi rekayasa teknologi, dan komitmen kami dalam mendampingi pertumbuhan bisnis melalui solusi digital yang terbukti praktis dan handal.',
          keywords: 'tentang axeonsoft, profil axeonsoft, digital agency jakarta indonesia, mitra teknologi bisnis, software house indonesia'
        },

        // ==================== CONTACT ====================
        {
          route: '/en/contact',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/contact',
          alternateEn: 'https://axeonsoft.com/en/contact',
          alternateId: 'https://axeonsoft.com/id/contact',
          title: 'Contact Axeonsoft - Start Your Digital Project Consultation',
          description: 'Get in touch with the Axeonsoft team to discuss your business requirements, request a demonstration, or explore our digital solutions via official WhatsApp.',
          keywords: 'contact axeonsoft, digital consultation, request a demo, discuss digital project, whatsapp consultation, hire web developers'
        },
        {
          route: '/id/contact',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/contact',
          alternateEn: 'https://axeonsoft.com/en/contact',
          alternateId: 'https://axeonsoft.com/id/contact',
          title: 'Hubungi Axeonsoft - Konsultasi Gratis Solusi Digital Bisnis',
          description: 'Konsultasikan kebutuhan website, sistem booking, toko online, atau pengelolaan media sosial bisnis Anda bersama tim Axeonsoft melalui WhatsApp resmi.',
          keywords: 'kontak axeonsoft, konsultasi website bisnis, nomor whatsapp axeonsoft, tanya solusi digital, diskusi proyek website'
        },

        // ==================== LANDING PAGE ====================
        {
          route: '/en/landing-page',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/landing-page',
          alternateEn: 'https://axeonsoft.com/en/landing-page',
          alternateId: 'https://axeonsoft.com/id/landing-page',
          title: 'Custom Landing Page Development - Fast & High Conversion | Axeonsoft',
          description: 'Custom-built, fast, and structured landing pages designed to clearly communicate your offer and drive business inquiries.',
          keywords: 'landing page development, custom landing page, business landing page, web design indonesia, high conversion landing page'
        },
        {
          route: '/id/landing-page',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/landing-page',
          alternateEn: 'https://axeonsoft.com/en/landing-page',
          alternateId: 'https://axeonsoft.com/id/landing-page',
          title: 'Jasa Pembuatan Landing Page Bisnis Cepat & Konversi Tinggi | Axeonsoft',
          description: 'Landing page kustom berkecepatan tinggi dengan desain persuasif untuk mengomunikasikan penawaran produk serta memaksimalkan konversi prospek WhatsApp.',
          keywords: 'jasa landing page, bikin landing page bisnis, jasa pembuatan landing page murah cepat, landing page konversi tinggi, web designer landing page'
        },

        // ==================== GAMES ====================
        {
          route: '/en/games',
          lang: 'en',
          canonical: 'https://axeonsoft.com/en/games',
          alternateEn: 'https://axeonsoft.com/en/games',
          alternateId: 'https://axeonsoft.com/id/games',
          title: 'Catbox Studio - Interactive Web Games & Gamification | Axeonsoft',
          description: 'Explore lightweight HTML5 instant-play browser games and brand gamification experiences engineered by Catbox Studio.',
          keywords: 'catbox studio, web games, html5 games, browser games, gamification axeonsoft, brand gamification'
        },
        {
          route: '/id/games',
          lang: 'id',
          canonical: 'https://axeonsoft.com/id/games',
          alternateEn: 'https://axeonsoft.com/en/games',
          alternateId: 'https://axeonsoft.com/id/games',
          title: 'Catbox Studio - Game Web HTML5 Interaktif & Gamifikasi Brand | Axeonsoft',
          description: 'Jelajahi game browser HTML5 instan dan solusi gamifikasi interaktif untuk brand dari divisi kreatif Catbox Studio Axeonsoft.',
          keywords: 'catbox studio, game browser html5, gamifikasi brand, game web interaktif indonesia, mini game promosi'
        }
      ]

      for (const item of routes) {
        const routeSegments = item.route.split('/').filter(Boolean)
        const baseName = routeSegments.pop()
        const parentDir = path.join(distDir, ...routeSegments)
        fs.mkdirSync(parentDir, { recursive: true })

        // Inject accurate localized title, description, keywords, canonical and hreflang alternate tags
        let pageHtml = rawHtml
          .replace(/<html(\s+[^>]*?)lang=["'][^"']*["']/i, `<html$1lang="${item.lang}"`)
          .replace(/<title>.*?<\/title>/i, `<title>${item.title}</title>`)
          .replace(/<meta\s+name=["']title["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="title" content="${item.title}" />`)
          .replace(/<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="description" content="${item.description}" />`)
          .replace(/<meta\s+name=["']keywords["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="keywords" content="${item.keywords}" />`)
          .replace(/<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="canonical" href="${item.canonical}" />`)
          .replace(/<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="alternate" hreflang="en" href="${item.alternateEn}" />`)
          .replace(/<link\s+rel=["']alternate["']\s+hreflang=["']id["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="alternate" hreflang="id" href="${item.alternateId}" />`)
          .replace(/<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="alternate" hreflang="x-default" href="${item.alternateEn}" />`)
          .replace(/<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:title" content="${item.title}" />`)
          .replace(/<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:description" content="${item.description}" />`)
          .replace(/<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:url" content="${item.canonical}" />`)
          .replace(/<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:title" content="${item.title}" />`)
          .replace(/<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:description" content="${item.description}" />`)
          .replace(/<meta\s+name=["']twitter:url["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:url" content="${item.canonical}" />`)

        // Write clean .html file (e.g. dist/id/solutions/website-catalog.html)
        fs.writeFileSync(path.join(parentDir, `${baseName}.html`), pageHtml, 'utf-8')

        // Also write directory index.html (e.g. dist/id/solutions/website-catalog/index.html)
        const subDir = path.join(parentDir, baseName)
        fs.mkdirSync(subDir, { recursive: true })
        fs.writeFileSync(path.join(subDir, 'index.html'), pageHtml, 'utf-8')
      }

      // 3. Pre-generate legacy route fallbacks (e.g. /solutions/website-catalog) so legacy links and crawlers receive HTTP 200 OK
      const legacyRoutes = [
        '/solutions/website-catalog',
        '/catalog',
        '/solutions/online-booking',
        '/booking',
        '/solutions/ecommerce',
        '/ecommerce',
        '/solutions/social-media',
        '/social-media',
        '/social-media-management',
        '/about-us',
        '/why-us',
        '/contact',
        '/landing-page',
        '/games'
      ]

      for (const legRoute of legacyRoutes) {
        const segs = legRoute.split('/').filter(Boolean)
        const bName = segs.pop()
        const pDir = path.join(distDir, ...segs)
        fs.mkdirSync(pDir, { recursive: true })
        fs.writeFileSync(path.join(pDir, `${bName}.html`), rawHtml, 'utf-8')

        const sDir = path.join(pDir, bName)
        fs.mkdirSync(sDir, { recursive: true })
        fs.writeFileSync(path.join(sDir, 'index.html'), rawHtml, 'utf-8')
      }

      console.log(`✓ Pre-rendered ${routes.length} bilingual static routes and ${legacyRoutes.length} legacy fallbacks for GitHub Pages HTTP 200 OK.`)
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    githubPagesSpaPlugin()
  ],
  server: {
    port: 3000,
    open: true
  },
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react']
        }
      }
    }
  }
})
