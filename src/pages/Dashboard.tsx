import Header from "../components/common/Header";
import WorkoutCard from "../components/workout/WorkoutCard";
import OverviewCard from "../components/common/OverviewCard";
import StatsGrid from "../components/common/StatsGrid";
import DailyGoals from "../components/common/DailyGoals";
import WeeklyCalendar from "../components/common/WeeklyCalendar";
import GoalsCard from "../components/common/GoalsCard";
import StreakCard from "../components/common/StreakCard";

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
