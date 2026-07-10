import Card from "../ui/Card";
import { user } from "../../data/user";

export default function OverviewCard() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-zinc-400 text-sm">Recovery</p>
          <h2 className="text-4xl font-bold">{user.recovery}%</h2>
        </div>
        <div className="text-right">
          <p className="text-zinc-400 text-sm">Sleep</p>
          <h2 className="text-3xl font-bold">{user.sleep} h</h2>
        </div>
      </div>
    </Card>
  );
}
