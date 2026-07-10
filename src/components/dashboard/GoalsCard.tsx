import Card from "../ui/Card";
import { goals } from "../../data/goals";

export default function GoalsCard() {
  return (
    <Card>
      <h3 className="font-bold text-lg mb-4">Current Goals</h3>
      <div className="space-y-4">
        {goals.map(goal => (
          <div key={goal.title}>
            <div className="flex justify-between text-sm mb-1">
              <span>{goal.title}</span>
              <span>{goal.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-zinc-800">
              <div
                className="h-2 rounded-full bg-lime-400"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
