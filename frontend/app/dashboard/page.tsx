"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  DashboardMobileNav,
  DashboardSidebar,
  useSectionNavigation,
} from "@/components/dashboard/DashboardNav";
import { EducationalNotice } from "@/components/dashboard/EducationalNotice";
import { ImpactAnalysis } from "@/components/dashboard/ImpactAnalysis";
import { InsightsSection } from "@/components/dashboard/InsightsSection";
import { KpiSection } from "@/components/dashboard/KpiSection";
import { MethodologySection } from "@/components/dashboard/MethodologySection";
import { RepaymentPlanner } from "@/components/dashboard/RepaymentPlanner";
import { SampleDataSection } from "@/components/dashboard/SampleDataSection";
import { UtilizationCalculation } from "@/components/dashboard/UtilizationCalculation";
import { UtilizationSimulator } from "@/components/dashboard/UtilizationSimulator";
import { UtilizationTrendChart } from "@/components/dashboard/UtilizationTrendChart";
import {
  DEFAULT_BALANCE,
  DEFAULT_MONTHLY_PAYMENT,
  ORIGINAL_UTILIZATION,
} from "@/lib/credit";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [utilization, setUtilization] = useState(ORIGINAL_UTILIZATION);
  const [currentBalance, setCurrentBalance] = useState(DEFAULT_BALANCE);
  const [monthlyPayment, setMonthlyPayment] = useState(DEFAULT_MONTHLY_PAYMENT);
  const { activeSection, scrollToSection } = useSectionNavigation();
  const router = useRouter();

  return (
    <motion.div
  initial={{ opacity: 0, scale: 0.98, y: 16 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.55, ease: "easeInOut" }}
  className="flex min-h-screen text-zinc-100 transition-all duration-700"
  style={{
    background: `
      radial-gradient(
        circle at top right,
        rgba(${Math.min(utilization * 2, 255)},120,255,0.15),
        transparent 40%
      ),
      radial-gradient(
        circle at bottom left,
        rgba(255,${Math.max(255 - utilization * 2, 50)},120,0.12),
        transparent 40%
      ),
      #020617
    `,
  }}
>
      <DashboardSidebar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardMobileNav
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        <main className="flex-1">
          <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
            <section id="dashboard" className="scroll-mt-24 space-y-8 lg:scroll-mt-8">
              <DashboardHeader />
              <EducationalNotice />
              <KpiSection
                utilization={utilization}
                monthlyPayment={monthlyPayment}
              />
            </section>

            <section id="simulation" className="scroll-mt-24 lg:scroll-mt-8">
              <UtilizationSimulator
                utilization={utilization}
                onUtilizationChange={setUtilization}
              />
            </section>

            <section id="repayment" className="scroll-mt-24 lg:scroll-mt-8">
              <RepaymentPlanner
                currentBalance={currentBalance}
                monthlyPayment={monthlyPayment}
                onBalanceChange={setCurrentBalance}
                onPaymentChange={setMonthlyPayment}
              />
            </section>

            <section id="analytics" className="scroll-mt-24 space-y-6 lg:scroll-mt-8">
              <div className="grid gap-6 xl:grid-cols-2">
                <ImpactAnalysis
                  previousUtilization={ORIGINAL_UTILIZATION}
                  currentUtilization={utilization}
                />
                <UtilizationTrendChart utilization={utilization} />
              </div>
              <InsightsSection />
              <UtilizationCalculation />
            </section>

            <section
              id="data-sources"
              className="scroll-mt-24 space-y-6 lg:scroll-mt-8"
            >
              <SampleDataSection />
              <MethodologySection />
            </section>
          </div>
        </main>
      </div>
    </motion.div>
  );
}
