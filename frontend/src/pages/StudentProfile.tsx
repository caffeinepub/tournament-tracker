import { useParams, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Trophy, Medal, Star, GraduationCap, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetStudent, useParticipationsForStudent, useAllTournaments } from '../hooks/useQueries';
import { formatDate } from '../lib/utils';

export default function StudentProfile() {
  const { studentId } = useParams({ from: '/students/$studentId' });
  const navigate = useNavigate();

  const studentIdBig = BigInt(studentId);
  const { data: student, isLoading: loadingStudent } = useGetStudent(studentIdBig);
  const { data: participations = [], isLoading: loadingParticipations } = useParticipationsForStudent(studentIdBig);
  const { data: tournaments = [] } = useAllTournaments();

  const tournamentMap = new Map(tournaments.map((t) => [t.id.toString(), t]));

  const bestRank = participations
    .filter((p) => p.position !== undefined && p.position !== null)
    .reduce<number | null>((best, p) => {
      const pos = Number(p.position);
      return best === null || pos < best ? pos : best;
    }, null);

  const sortedParticipations = [...participations].sort((a, b) => {
    const posA = a.position !== undefined && a.position !== null ? Number(a.position) : Infinity;
    const posB = b.position !== undefined && b.position !== null ? Number(b.position) : Infinity;
    return posA - posB;
  });

  const isLoading = loadingStudent || loadingParticipations;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/students' })}
        className="mb-6 text-muted-foreground hover:text-gold gap-2"
      >
        <ArrowLeft size={16} />
        Back to Students
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full bg-navy-card" />
          <Skeleton className="h-24 w-full bg-navy-card" />
          <Skeleton className="h-48 w-full bg-navy-card" />
        </div>
      ) : !student ? (
        <div className="text-center py-20 text-muted-foreground">Student not found.</div>
      ) : (
        <>
          {/* Profile Header */}
          <Card className="bg-navy-card border-border mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-full bg-gold/10 border-2 border-gold/40 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-4xl text-gold">
                    {student.fullName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h1 className="font-display text-4xl text-gold">{student.fullName}</h1>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <GraduationCap size={14} />
                      <span>{student.grade}</span>
                    </div>
                    {student.contactInfo && (
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Phone size={14} />
                        <span>{student.contactInfo}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
            <Card className="bg-navy-card border-border">
              <CardContent className="p-4 text-center">
                <Trophy size={24} className="text-gold mx-auto mb-1" />
                <p className="text-3xl font-display text-gold">{participations.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">Tournaments</p>
              </CardContent>
            </Card>
            <Card className="bg-navy-card border-border">
              <CardContent className="p-4 text-center">
                <Star size={24} className="text-gold mx-auto mb-1" />
                <p className="text-3xl font-display text-gold">{bestRank !== null ? `#${bestRank}` : '—'}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">Best Rank</p>
              </CardContent>
            </Card>
            <Card className="bg-navy-card border-border col-span-2 sm:col-span-1">
              <CardContent className="p-4 text-center">
                <Medal size={24} className="text-gold mx-auto mb-1" />
                <p className="text-3xl font-display text-gold">
                  {participations.filter((p) => p.position !== undefined && p.position !== null && Number(p.position) <= 3).length}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">Top 3 Finishes</p>
              </CardContent>
            </Card>
          </div>

          {/* Tournament History */}
          <Card className="bg-navy-card border-border">
            <CardHeader className="border-b border-border pb-4">
              <CardTitle className="font-display text-2xl text-gold">Tournament History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {sortedParticipations.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Trophy size={40} className="mx-auto mb-3 opacity-30" />
                  <p>No tournament records yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {sortedParticipations.map((p) => {
                    const tournament = tournamentMap.get(p.tournamentId.toString());
                    const pos = p.position !== undefined && p.position !== null ? Number(p.position) : null;
                    return (
                      <div key={p.id.toString()} className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-display text-lg ${
                            pos === 1 ? 'bg-yellow-500/20 border border-yellow-500/50 text-yellow-400' :
                            pos === 2 ? 'bg-gray-400/20 border border-gray-400/50 text-gray-300' :
                            pos === 3 ? 'bg-amber-700/20 border border-amber-700/50 text-amber-600' :
                            'bg-gold/10 border border-gold/30 text-gold'
                          }`}>
                            {pos !== null ? `#${pos}` : '—'}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">
                              {tournament?.name ?? `Tournament #${p.tournamentId}`}
                            </p>
                            <div className="flex items-center gap-3 mt-0.5">
                              {tournament && (
                                <>
                                  <Badge variant="secondary" className="text-xs px-2 py-0">{tournament.sport}</Badge>
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar size={11} />
                                    {formatDate(tournament.date)}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          {p.score !== undefined && p.score !== null && (
                            <p className="text-sm font-semibold text-gold">{Number(p.score)} pts</p>
                          )}
                          {p.notes && (
                            <p className="text-xs text-muted-foreground mt-0.5 max-w-32 truncate">{p.notes}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
