import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useCreateParticipation, useUpdateParticipation } from '../hooks/useQueries';
import type { Student, Tournament, Participation } from '../backend';

interface ParticipationFormProps {
  open: boolean;
  onClose: () => void;
  participation: Participation | null;
  students: Student[];
  tournaments: Tournament[];
}

export default function ParticipationForm({
  open,
  onClose,
  participation,
  students,
  tournaments,
}: ParticipationFormProps) {
  const [studentId, setStudentId] = useState('');
  const [tournamentId, setTournamentId] = useState('');
  const [position, setPosition] = useState('');
  const [score, setScore] = useState('');
  const [notes, setNotes] = useState('');

  const createMutation = useCreateParticipation();
  const updateMutation = useUpdateParticipation();
  const isLoading = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (participation) {
      setStudentId(participation.studentId.toString());
      setTournamentId(participation.tournamentId.toString());
      setPosition(participation.position !== undefined && participation.position !== null ? Number(participation.position).toString() : '');
      setScore(participation.score !== undefined && participation.score !== null ? Number(participation.score).toString() : '');
      setNotes(participation.notes ?? '');
    } else {
      setStudentId('');
      setTournamentId('');
      setPosition('');
      setScore('');
      setNotes('');
    }
  }, [participation, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!participation && (!studentId || !tournamentId)) return;

    const positionBigint = position.trim() ? BigInt(parseInt(position)) : null;
    const scoreBigint = score.trim() ? BigInt(parseInt(score)) : null;
    const notesVal = notes.trim() || null;

    try {
      if (participation) {
        await updateMutation.mutateAsync({
          id: participation.id,
          position: positionBigint,
          score: scoreBigint,
          notes: notesVal,
        });
        toast.success('Record updated successfully');
      } else {
        await createMutation.mutateAsync({
          studentId: BigInt(studentId),
          tournamentId: BigInt(tournamentId),
          position: positionBigint,
          score: scoreBigint,
          notes: notesVal,
        });
        toast.success('Participation logged successfully');
      }
      onClose();
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
  };

  const isEditing = !!participation;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-navy-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-gold">
            {isEditing ? 'Edit Record' : 'Log Participation'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {isEditing ? 'Update participation details.' : 'Record a student\'s participation in a tournament.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {!isEditing && (
            <>
              <div className="space-y-1.5">
                <Label className="text-foreground font-semibold">Student *</Label>
                <Select value={studentId} onValueChange={setStudentId} required>
                  <SelectTrigger className="bg-secondary border-border focus:border-gold/50">
                    <SelectValue placeholder="Select a student..." />
                  </SelectTrigger>
                  <SelectContent className="bg-navy-card border-border">
                    {students.map((s) => (
                      <SelectItem key={s.id.toString()} value={s.id.toString()} className="hover:bg-secondary focus:bg-secondary">
                        {s.fullName} <span className="text-muted-foreground ml-1">({s.grade})</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-foreground font-semibold">Tournament *</Label>
                <Select value={tournamentId} onValueChange={setTournamentId} required>
                  <SelectTrigger className="bg-secondary border-border focus:border-gold/50">
                    <SelectValue placeholder="Select a tournament..." />
                  </SelectTrigger>
                  <SelectContent className="bg-navy-card border-border">
                    {tournaments.map((t) => (
                      <SelectItem key={t.id.toString()} value={t.id.toString()} className="hover:bg-secondary focus:bg-secondary">
                        {t.name} <span className="text-muted-foreground ml-1">({t.sport})</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="position" className="text-foreground font-semibold">
                Position <span className="text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Input
                id="position"
                type="number"
                min="1"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. 1"
                className="bg-secondary border-border focus:border-gold/50"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="score" className="text-foreground font-semibold">
                Score <span className="text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Input
                id="score"
                type="number"
                min="0"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                placeholder="e.g. 95"
                className="bg-secondary border-border focus:border-gold/50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes" className="text-foreground font-semibold">
              Notes <span className="text-muted-foreground font-normal">(optional)</span>
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional remarks..."
              rows={3}
              className="bg-secondary border-border focus:border-gold/50 resize-none"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="border-border">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || (!isEditing && (!studentId || !tournamentId))}
              className="bg-gold text-navy-dark hover:bg-gold-light font-bold"
            >
              {isLoading && <Loader2 size={16} className="animate-spin mr-2" />}
              {isEditing ? 'Save Changes' : 'Log Record'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
