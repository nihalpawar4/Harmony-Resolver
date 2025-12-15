# 💕 Harmony Resolver

**An AI-Powered Relationship Conflict Mediator**

Harmony Resolver is a beautiful, loving web application that helps users navigate relationship conflicts with empathy and understanding. Powered by Google Gemini AI and based on proven psychology techniques (Gottman Method, Non-Violent Communication, Emotionally Focused Therapy), it provides neutral, balanced guidance for healing relationships.

> **Note**: This AI is specialized for relationship topics only - love, conflicts, communication, intimacy, and family/friend disputes.

## ✨ Features

### Core Features
- **🤖 Gemini AI Mediation**: Get structured, empathetic advice based on psychology research
- **💬 Beautiful Chat Interface**: Warm, loving chat UI with user and AI message bubbles
- **💕 Warm Empathy Theme**: Soft pink/rose color palette designed for emotional safety
- **🌓 Dark Mode**: Beautiful light and dark themes
- **📱 Fully Responsive**: Mobile-first design with fixed bottom input

### Authentication & Data
- **🔐 Supabase Auth**: Email sign-up/sign-in for logged-in users
- **👤 Guest Mode**: Anonymous usage with local storage (no sign-up required)
- **📚 Session History**: View past sessions from Supabase or localStorage
- **☁️ Cloud Sync**: Logged-in users get their sessions saved to Supabase

### Safety & Ethics
- **🚫 Topic Gating**: AI strictly responds to relationship topics only
- **🆘 Crisis Detection**: Automatic safety messages with hotlines
- **⚖️ Neutral Mediation**: Always validates both perspectives

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Authentication**: [Supabase Auth](https://supabase.com/auth)
- **Database**: [Supabase](https://supabase.com/) (sessions storage)
- **AI**: [Google Gemini 2.5 Flash](https://ai.google.dev/) (free tier)
- **Deployment**: [Vercel](https://vercel.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- Google Gemini API key (free)
- Supabase project (for auth & database)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/harmony-resolver.git
   cd harmony-resolver
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Edit `.env.local` with your values

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Getting a Gemini API Key (Free)

1. Go to [aistudio.google.com](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to `.env.local`:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```
4. Run this SQL in Supabase SQL Editor:
   ```sql
   CREATE TABLE sessions (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     dispute_text TEXT NOT NULL,
     ai_response TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
   );

   ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "Users can view own sessions" ON sessions
     FOR SELECT USING (auth.uid() = user_id);

   CREATE POLICY "Users can insert own sessions" ON sessions
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can delete own sessions" ON sessions
     FOR DELETE USING (auth.uid() = user_id);
   ```

## 🎨 Theme: Warm Empathy

A loving color palette designed for emotional safety:

| Color | Hex | Usage |
|-------|-----|-------|
| Rose | `#FF9AA2` | Primary, buttons, CTAs |
| Blush | `#F8D7DA` | AI bubbles, backgrounds |
| Blush Light | `#FFE4E6` | Gradients, accents |
| Coral | `#FFC4D0` | Highlights, borders |
| Charcoal | `#1F2937` | Headings |
| Body Gray | `#4B5563` | Body text |
| Navy | `#121212` | Dark mode background |

## 🧠 AI System Prompt

Harmony uses a carefully crafted system prompt that:

1. **Strictly enforces topic gating** - Only responds to relationship topics
2. **Validates emotions** before problem-solving
3. **Honors both perspectives** without taking sides
4. **Provides NVC-based communication scripts**
5. **Suggests Gottman-inspired repair strategies**
6. **Includes safety protocols** for detecting abuse/crisis

## 📁 Project Structure

```
harmony-resolver/
├── src/
│   ├── app/
│   │   ├── api/resolve/          # Gemini AI endpoint
│   │   ├── auth/                 # Auth pages & callback
│   │   ├── history/              # Session history
│   │   ├── resolve/              # Chat interface
│   │   ├── settings/             # User settings
│   │   ├── upgrade/              # Pricing page
│   │   ├── globals.css           # Warm Empathy theme
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Landing page
│   ├── components/
│   │   ├── providers/            # Auth & theme providers
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── auth-form.tsx         # Sign in/up form
│   │   ├── chat-bubble.tsx       # Chat messages
│   │   ├── disclaimer-banner.tsx # Legal + crisis resources
│   │   ├── header.tsx            # App header
│   │   └── input-bar.tsx         # Message input
│   └── lib/
│       ├── supabase/             # Supabase clients
│       ├── types.ts              # TypeScript types
│       └── utils.ts              # Utilities
└── README.md
```

## ⚠️ Disclaimer

**Harmony Resolver provides AI-generated suggestions for informational purposes only.** This is NOT a substitute for professional therapy, counseling, or legal advice.

**Crisis Resources:**
- **National Domestic Violence Hotline**: 1-800-799-7233
- **988 Suicide & Crisis Lifeline**: Call or text 988
- **Crisis Text Line**: Text HOME to 741741

## 📄 License

MIT License - feel free to use this project as a foundation for your own applications.

---

Built with 💕 for healthier, happier relationships
