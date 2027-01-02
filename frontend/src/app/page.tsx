import Hero from '@/components/Hero';
import Card from '@/components/Card';

export default function HomePage() {
  return (
    <div>
      <Hero />
      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Everything You Need to Stay on Budget
          </h2>
          <p className="text-zinc-400 mt-2">
            Built for college students tracking daily allowances, food, and recurring bills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            title="Smart Expense Logging"
            description="Record chai, canteen meals, travel, and study supplies in under 5 seconds."
            actionText="Log Expense"
          />
          <Card
            title="Monthly Budget Alerts"
            description="Set category spending caps and get warned before your allowance runs low."
            actionText="Set Limits"
          />
          <Card
            title="AI Spending Insights"
            description="Spot hidden spending habits and get personalized tips to save more every month."
            actionText="View Insights"
          />
        </div>
      </section>
    </div>
  );
}
