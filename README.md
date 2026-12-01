# Shikbo (শিখবো) 🎓
### Bangladesh's Industry-Ready Mobile & Web Exam Platform for BCS, Bank & Govt Job Prep

> **"শুধু উত্তর নয়—শিখুন কেন সঠিক, কেন বাকি অপশনগুলো ভুল, এবং মনে রাখার শর্টকাট টেকনিক।"**

**Shikbo (শিখবো)** solves the single biggest flaw in traditional guidebooks (MP3, Professors, Digest) and static quiz apps: **the lack of deep, conceptual explanations, trap avoidance, and real-time OMR exam simulation.**

---

## 🌟 Core Highlights

### 1. 📚 ৪,০১,৭৩৫+ প্রশ্নব্যাংক ও ৫-স্তরের বিশদ ব্যাখ্যা (5-Layer Explanation)
Every single question comes with a student-friendly, intuitive breakdown:
1. **🎯 সরাসরি উত্তর (Direct Answer):** The concise, verified answer.
2. **🧠 সহজ ভাষায় গভীর বিশ্লেষণ (Concept Breakdown):** Plain-language logic so anyone can intuitively understand the grammar rule, historical context, or mathematical logic.
3. **⚠️ বাকি অপশনগুলো কেন ভুল? (Trap Option Avoidance):** Explains exactly why other options are false, targeting the common pitfalls where candidates lose marks.
4. **💡 মনে রাখার ছন্দ ও শর্টকাট টেকনিক (Mnemonics & Shortcuts):** High-yield memory tricks and formulas.
5. **📌 সম্পর্কিত বিগত বছরের প্রশ্ন (Related Past Questions):** Cross-referenced actual questions from other job exams.

### 2. 📱 Industry-Ready Mobile PWA (Progressive Web App)
- **Installable Native-Like App:** Works standalone with custom app icon, splash screen, and shortcuts.
- **Offline Shell & Fast IndexedDB:** Instant loading backed by 205 compressed `.jgz` subject shards.
- **Mobile Ergonomics:** Safe-area notch padding (`pt-safe`, `pb-safe`), thumb-friendly bottom navigation, and zero tap lag.

### 3. 📝 Live Exam Center & OMR Simulator
- Real BCS 200-question preliminary exam simulator + 50 Full-length model tests.
- Official negative marking algorithm: **+1 for correct, -0.5 for wrong answers**.
- Interactive Question Palette with quick jumping and timer auto-submit.
- **ভুলের খাতা (Mistake Bank):** Automatically isolates and logs every incorrect answer for targeted revision.

### 4. 🔒 Mandatory Authentication & Cloud Sync
- **Supabase PostgreSQL & Auth:** Secure student accounts with Row Level Security (RLS).
- **Offline Fallback:** Automatic local fallback if cloud is disconnected or in development.
- **Cross-device Sync:** Exam history, scores, and mistake bank synced seamlessly.

### 5. 🎨 Thoughtful Dual Theme
- **Light Mode:** Modern soft `#E9EEEB` canvas with crisp `#FFFFFF` question cards for zero eye strain.
- **Dark Mode:** Deep `#121212` canvas with `#1E1E1E` cards and high-contrast typography.

---

## 🚀 Quick Start

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

### Production Deployment (Cloudflare Pages)
```bash
# Deploy to Cloudflare Pages
npx wrangler pages deploy dist --project-name=proshno-ai --commit-dirty=true
```

---

© 2026 **Shikbo (শিখবো)**. All rights reserved.
