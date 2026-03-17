import { useState } from 'react';
import { ClipboardList, Plus, Search, Trash2, Medal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useAllParticipations, useAllStudents, useAllTournaments } from '../hooks/useQueries';
import ParticipationForm from '../components/ParticipationForm';
import { formatDate } from '../lib/utils';
import type { Participation } from '../backend';

export default function Participations() {
  const { data: participations = [], isLoading: loadingP } = useAllParticipations();
  const { data: students = [], isLoading: loadingS } = useAllStudents();
  const { data: tournaments = [], isLoading: loadingT } = useAllTournaments();
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editParticipation, setEditParticipation] = useState<Participation | null>(null);

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const tournamentMap = new Map(tournaments.map((t) => [t.id.toString(), t]));

  const filtered = participations.filter((p) => {
    const student = studentMap.get(p.studentId.toString());
    const tournament = tournamentMap.get(p.tournamentId.toString());
    const q = search.toLowerCase();
    return (
      student?.fullName.toLowerCase().includes(q) ||
      tournament?.name.toLowerCase().includes(q) ||
      tournament?.sport.toLowerCase().includes(q)
    );
  });

  const isLoading = loadingP || loadingS || loadingT;

  const handleEdit = (p: Participation) => {
    setEditParticipation(p);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditParticipation(null);
    setFormOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-5xl text-gold tracking-wide flex items-center gap-3">
            <ClipboardList size={36} className="text-gold" />
            Records
          </h1>
          <p className="text-muted-foreground mt-1">{participations.length} participation record{participations.length !== 1 ? 's' : ''}</p>
        </div>
        <Button
          onClick={handleAdd}
          className="bg-gold text-navy-dark hover:bg-gold-light font-bold gap-2 shadow-gold"
        >
          <Plus size={18} />
          Log Participation
        </Button>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by student or tournament..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-navy-card border-border focus:border-gold/50"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-full bg-navy-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Medal size={56} className="text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground text-lg">
            {search ? 'No records match your search.' : 'No participation records yet. Log the first one!'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => {
            const student = studentMap.get(p.studentId.toString());
            const tournament = tournamentMap.get(p.tournamentId.toString());
            const pos = p.position !== undefined && p.position !== null ? Number(p.position) : null;

            return (
              <Card key={p.id.toString()} className="bg-navy-card border-border hover:border-gold/30 transition-all">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-display text-lg border ${
                        pos === 1 ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400' :
                        pos === 2 ? 'bg-gray-400/20 border-gray-400/50 text-gray-300' :
                        pos === 3 ? 'bg-amber-700/20 border-amber-700/50 text-amber-600' :
                        'bg-gold/10 border-gold/30 text-gold'
                      }`}>
                        {pos !== null ? `#${pos}` : '—'}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-foreground">
                            {student?.fullName ?? `Student #${p.studentId}`}
                          </span>
                          <span className="text-muted-foreground text-sm">in</span>
                          <span className="font-semibold text-foreground">
                            {tournament?.name ?? `Tournament #${p.tournamentId}`}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {tournament && (
                            <Badge variant="secondary" className="text-xs px-2 py-0">{tournament.sport}</Badge>
                          )}
                          {tournament && (
                            <span className="text-xs text-muted-foreground">{formatDate(tournament.date)}</span>
                          )}
                          {student && (
                            <span className="text-xs text-muted-foreground">· {student.grade}</span>
                          )}
                          {p.score !== undefined && p.score !== null && (
                            <span className="text-xs font-semibold text-gold">{Number(p.score)} pts</span>
                          )}
                          {p.notes && (
                            <span className="text-xs text-muted-foreground italic truncate max-w-48">"{p.notes}"</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-gold hover:bg-gold/10"
                        onClick={() => handleEdit(p)}
                        title="Edit record"
                      >
                        <Medal size={14} />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            title="Delete record"
                          >
                            <Trash2 size={14} />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-navy-card border-border">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-foreground">Delete Record?</AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                              This will permanently remove this participation record. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-border">Cancel</AlertDialogCancel>
                            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <ParticipationForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditParticipation(null); }}
        participation={editParticipation}
        students={students}
        tournaments={tournaments}
      />
    </div>
  );
}
