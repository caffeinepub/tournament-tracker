import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useCreateTournament, useUpdateTournament } from '../hooks/useQueries';
import type { Tournament } from '../backend';

interface TournamentFormProps {
  open: boolean;
  onClose: () => void;
  tournament: Tournament | null;
}

function bigintToDateString(ts: bigint): string {
  if (ts === 0n) return '';
  // Backend stores as milliseconds (Int)
  const ms = Number(ts);
  if (ms === 0) return '';
  const d = new Date(ms);
  return d.toISOString().split('T')[0];
}

function dateStringToBigint(s: string): bigint {
  if (!s) return 0n;
  return BigInt(new Date(s).getTime());
}

export default function TournamentForm({ open, onClose, tournament }: TournamentFormProps) {
  const [name, setName] = useState('');
  const [sport, setSport] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  const createMutation = useCreateTournament();
  const updateMutation = useUpdateTournament();
  const isLoading = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (tournament) {
      setName(tournament.name);
      setSport(tournament.sport);
      setDate(bigintToDateString(tournament.date));
      setLocation(tournament.location);
    } else {
      setName('');
      setSport('');
      setDate('');
      setLocation('');
    }
  }, [tournament, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !sport.trim() || !date || !location.trim()) return;

    try {
      const dateBigint = dateStringToBigint(date);
      if (tournament) {
        await updateMutation.mutateAsync({
          id: tournament.id,
          name: name.trim(),
          sport: sport.trim(),
          date: dateBigint,
          location: location.trim(),
        });
        toast.success('Tournament updated successfully');
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          sport: sport.trim(),
          date: dateBigint,
          location: location.trim(),
        });
        toast.success('Tournament added successfully');
      }
      onClose();
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-navy-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-gold">
            {tournament ? 'Edit Tournament' : 'Add New Tournament'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {tournament ? 'Update tournament details below.' : 'Fill in the details to register a new tournament.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="tname" className="text-foreground font-semibold">Tournament Name *</Label>
            <Input
              id="tname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Regional Science Olympiad"
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sport" className="text-foreground font-semibold">Sport / Category *</Label>
            <Input
              id="sport"
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              placeholder="e.g. Basketball, Chess, Swimming"
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="date" className="text-foreground font-semibold">Date *</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="location" className="text-foreground font-semibold">Location *</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. City Sports Complex"
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="border-border">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !name.trim() || !sport.trim() || !date || !location.trim()}
              className="bg-gold text-navy-dark hover:bg-gold-light font-bold"
            >
              {isLoading && <Loader2 size={16} className="animate-spin mr-2" />}
              {tournament ? 'Save Changes' : 'Add Tournament'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
