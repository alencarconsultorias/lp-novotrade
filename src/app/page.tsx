import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Problem } from '@/components/sections/Problem'
import { Solution } from '@/components/sections/Solution'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Technology } from '@/components/sections/Technology'
import { Benefits } from '@/components/sections/Benefits'
import { OperationModels } from '@/components/sections/OperationModels'
import { Coverage } from '@/components/sections/Coverage'
import { HumanExecution } from '@/components/sections/HumanExecution'
import { Authority } from '@/components/sections/Authority'
import { QuoteForm } from '@/components/sections/QuoteForm'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { WhatsAppFAB } from '@/components/ui/WhatsAppFAB'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Problem />
        <Solution />
        <Technology />
        <HowItWorks />
        <Benefits />
        <OperationModels />
        <Coverage />
        <HumanExecution />
        <Authority />
        <QuoteForm />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
