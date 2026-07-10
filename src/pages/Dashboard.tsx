import Header from "../components/dashboard/Header";
import WorkoutCard from "../components/dashboard/WorkoutCard";
import OverviewCard from "../components/dashboard/OverviewCard";
import StatsGrid from "../components/dashboard/StatsGrid";
import DailyGoals from "../components/dashboard/DailyGoals";
import WeeklyCalendar from "../components/dashboard/WeeklyCalendar";
import GoalsCard from "../components/dashboard/GoalsCard";
import StreakCard from "../components/dashboard/StreakCard";

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-md space-y-6 p-6 pb-28">
      <Header />
      <OverviewCard />
      <WorkoutCard />
      <StatsGrid />
      <GoalsCard />
      <DailyGoals />
      <WeeklyCalendar />
      <StreakCard />
    </main>
  );
}
