import { Link } from '@tanstack/react-router';
import { Users, Trophy, ClipboardList, TrendingUp, ArrowRight, Medal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAllStudents, useAllTournaments, useAllParticipations } from '../hooks/useQueries';
import { formatDate } from '../lib/utils';

function StatCard({
  title,
  value,
  icon: Icon,
  linkTo,
  loading,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  linkTo: string;
  loading: boolean;
}) {
  return (
    <Link to={linkTo}>
      <Card className="bg-navy-card border-border hover:border-gold/50 transition-all duration-200 hover:shadow-gold cursor-pointer group">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
              {loading ? (
                <Skeleton className="h-10 w-16 mt-1 bg-secondary" />
              ) : (
                <p className="text-4xl font-display text-gold mt-1">{value}</p>
              )}
            </div>
            <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <Icon size={24} className="text-gold" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground group-hover:text-gold transition-colors">
            <span>View all</span>
            <ArrowRight size={12} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function Dashboard() {
  const { data: students = [], isLoading: loadingStudents } = useAllStudents();
  const { data: tournaments = [], isLoading: loadingTournaments } = useAllTournaments();
  const { data: participations = [], isLoading: loadingParticipations } = useAllParticipations();

  const recentActivity = [...participations]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 5);

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const tournamentMap = new Map(tournaments.map((t) => [t.id.toString(), t]));

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Hero */}
      <div className="mb-8">
        <h1 className="font-display text-5xl text-gold tracking-wide">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track student performance across all tournaments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard title="Total Students" value={students.length} icon={Users} linkTo="/students" loading={loadingStudents} />
        <StatCard title="Tournaments" value={tournaments.length} icon={Trophy} linkTo="/tournaments" loading={loadingTournaments} />
        <StatCard title="Participation Records" value={participations.length} icon={ClipboardList} linkTo="/participations" loading={loadingParticipations} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <Link to="/students">
          <Button variant="outline" className="w-full h-14 border-border hover:border-gold/50 hover:bg-gold/10 hover:text-gold gap-2 font-semibold">
            <Users size={18} /> Manage Students
          </Button>
        </Link>
        <Link to="/tournaments">
          <Button variant="outline" className="w-full h-14 border-border hover:border-gold/50 hover:bg-gold/10 hover:text-gold gap-2 font-semibold">
            <Trophy size={18} /> Manage Tournaments
          </Button>
        </Link>
        <Link to="/participations">
          <Button variant="outline" className="w-full h-14 border-border hover:border-gold/50 hover:bg-gold/10 hover:text-gold gap-2 font-semibold">
            <ClipboardList size={18} /> Log Participation
          </Button>
        </Link>
      </div>

      {/* Recent Activity */}
      <Card className="bg-navy-card border-border">
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="font-display text-2xl text-gold flex items-center gap-2">
            <TrendingUp size={22} className="text-gold" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loadingParticipations ? (
            <div className="p-6 space-y-3">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-14 w-full bg-secondary" />
              ))}
            </div>
          ) : recentActivity.length === 0 ? (
            <div className="p-12 text-center">
              <Medal size={40} className="text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-muted-foreground">No participation records yet.</p>
              <Link to="/participations">
                <Button variant="outline" className="mt-4 border-gold/40 text-gold hover:bg-gold/10">
                  Log First Record
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentActivity.map((p) => {
                const student = studentMap.get(p.studentId.toString());
                const tournament = tournamentMap.get(p.tournamentId.toString());
                return (
                  <div key={p.id.toString()} className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                        <Medal size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {student?.fullName ?? `Student #${p.studentId}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {tournament?.name ?? `Tournament #${p.tournamentId}`}
                          {tournament && <span className="ml-2 text-xs">· {tournament.sport}</span>}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {p.position !== undefined && p.position !== null ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold/20 text-gold border border-gold/30">
                          #{Number(p.position)}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">No rank</span>
                      )}
                      {p.score !== undefined && p.score !== null && (
                        <p className="text-xs text-muted-foreground mt-1">{Number(p.score)} pts</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
