import { useParams, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Users, MapPin, Calendar, Trophy, Medal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetTournament, useParticipationsForTournament, useAllStudents } from '../hooks/useQueries';
import { formatDate } from '../lib/utils';

export default function TournamentDetail() {
  const { tournamentId } = useParams({ from: '/tournaments/$tournamentId' });
  const navigate = useNavigate();

  const tournamentIdBig = BigInt(tournamentId);
  const { data: tournament, isLoading: loadingTournament } = useGetTournament(tournamentIdBig);
  const { data: participations = [], isLoading: loadingParticipations } = useParticipationsForTournament(tournamentIdBig);
  const { data: students = [] } = useAllStudents();

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));

  const sortedParticipations = [...participations].sort((a, b) => {
    const posA = a.position !== undefined && a.position !== null ? Number(a.position) : Infinity;
    const posB = b.position !== undefined && b.position !== null ? Number(b.position) : Infinity;
    return posA - posB;
  });

  const isLoading = loadingTournament || loadingParticipations;

  const getRankStyle = (pos: number | null) => {
    if (pos === 1) return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400';
    if (pos === 2) return 'bg-gray-400/20 border-gray-400/50 text-gray-300';
    if (pos === 3) return 'bg-amber-700/20 border-amber-700/50 text-amber-600';
    return 'bg-gold/10 border-gold/30 text-gold';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/tournaments' })}
        className="mb-6 text-muted-foreground hover:text-gold gap-2"
      >
        <ArrowLeft size={16} />
        Back to Tournaments
      </Button>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-36 w-full bg-navy-card" />
          <Skeleton className="h-64 w-full bg-navy-card" />
        </div>
      ) : !tournament ? (
        <div className="text-center py-20 text-muted-foreground">Tournament not found.</div>
      ) : (
        <>
          {/* Tournament Header */}
          <Card className="bg-navy-card border-border mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold/40 flex items-center justify-center flex-shrink-0">
                  <Trophy size={28} className="text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="font-display text-4xl text-gold">{tournament.name}</h1>
                  <Badge className="mt-2 bg-gold/20 text-gold border border-gold/30 font-semibold">
                    {tournament.sport}
                  </Badge>
                  <div className="flex flex-wrap gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar size={14} />
                      <span>{formatDate(tournament.date)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin size={14} />
                      <span>{tournament.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Users size={14} />
                      <span>{participations.length} participant{participations.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="bg-navy-card border-border">
            <CardHeader className="border-b border-border pb-4">
              <CardTitle className="font-display text-2xl text-gold flex items-center gap-2">
                <Medal size={22} className="text-gold" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {sortedParticipations.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Users size={40} className="mx-auto mb-3 opacity-30" />
                  <p>No participants recorded yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {sortedParticipations.map((p, index) => {
                    const student = studentMap.get(p.studentId.toString());
                    const pos = p.position !== undefined && p.position !== null ? Number(p.position) : null;
                    return (
                      <div
                        key={p.id.toString()}
                        className={`flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors ${
                          index === 0 && pos === 1 ? 'bg-yellow-500/5' : ''
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-display text-lg border ${getRankStyle(pos)}`}>
                            {pos !== null ? `#${pos}` : '—'}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">
                              {student?.fullName ?? `Student #${p.studentId}`}
                            </p>
                            {student && (
                              <p className="text-xs text-muted-foreground">{student.grade}</p>
                            )}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          {p.score !== undefined && p.score !== null && (
                            <p className="text-sm font-bold text-gold">{Number(p.score)} pts</p>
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
