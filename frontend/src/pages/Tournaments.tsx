import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Trophy, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useAllTournaments } from '../hooks/useQueries';
import TournamentCard from '../components/TournamentCard';
import TournamentForm from '../components/TournamentForm';
import type { Tournament } from '../backend';

export default function Tournaments() {
  const { data: tournaments = [], isLoading } = useAllTournaments();
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editTournament, setEditTournament] = useState<Tournament | null>(null);
  const navigate = useNavigate();

  const filtered = tournaments.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.sport.toLowerCase().includes(search.toLowerCase()) ||
      t.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (tournament: Tournament) => {
    setEditTournament(tournament);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditTournament(null);
    setFormOpen(true);
  };

  const handleClose = () => {
    setFormOpen(false);
    setEditTournament(null);
  };

  const handleCardClick = (tournament: Tournament) => {
    navigate({ to: '/tournaments/$tournamentId', params: { tournamentId: tournament.id.toString() } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-5xl text-gold tracking-wide flex items-center gap-3">
            <Trophy size={36} className="text-gold" />
            Tournaments
          </h1>
          <p className="text-muted-foreground mt-1">{tournaments.length} tournament{tournaments.length !== 1 ? 's' : ''} registered</p>
        </div>
        <Button
          onClick={handleAdd}
          className="bg-gold text-navy-dark hover:bg-gold-light font-bold gap-2 shadow-gold"
        >
          <Plus size={18} />
          Add Tournament
        </Button>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, sport, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-navy-card border-border focus:border-gold/50"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-44 w-full bg-navy-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Trophy size={56} className="text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground text-lg">
            {search ? 'No tournaments match your search.' : 'No tournaments yet. Add your first tournament!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tournament) => (
            <TournamentCard
              key={tournament.id.toString()}
              tournament={tournament}
              onEdit={handleEdit}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}

      <TournamentForm open={formOpen} onClose={handleClose} tournament={editTournament} />
    </div>
  );
}
