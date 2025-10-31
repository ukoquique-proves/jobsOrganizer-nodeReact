import { Job } from '../../shared/types.ts';
import { useDashboardStats } from '../../application/hooks/useDashboardStats';
import StatsGrid from './StatsGrid';
import PriorityDistribution from './PriorityDistribution';
import ApplicationStatus from './ApplicationStatus';
import RecentActivity from './RecentActivity';

interface DashboardProps {
  jobs: Job[];
}

const Dashboard: React.FC<DashboardProps> = ({ jobs }) => {
  const { stats, priorityStats, recentActivity } = useDashboardStats(jobs);

  return (
    <div className="space-y-6">
      <StatsGrid stats={stats} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PriorityDistribution priorityStats={priorityStats} />
        <ApplicationStatus stats={stats} />
      </div>
      <RecentActivity recentActivity={recentActivity} />
    </div>
  );
};

export default Dashboard;
