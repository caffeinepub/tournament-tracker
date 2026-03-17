import { Pencil, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Tournament } from '../backend';
import { formatDate } from '../lib/utils';

interface TournamentCardProps {
  tournament: Tournament;
  onEdit: (tournament: Tournament) => void;
  onClick: (tournament: Tournament) => void;
}

export default function TournamentCard({ tournament, onEdit, onClick }: TournamentCardProps) {
  return (
    <Card
      className="bg-navy-card border-border hover:border-gold/40 transition-all duration-200 hover:shadow-gold cursor-pointer group"
      onClick={() => onClick(tournament)}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-foreground truncate group-hover:text-gold transition-colors text-base">
              {tournament.name}
            </h3>
            <Badge className="mt-1 bg-gold/20 text-gold border border-gold/30 text-xs font-semibold">
              {tournament.sport}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-gold hover:bg-gold/10 flex-shrink-0"
            onClick={(e) => { e.stopPropagation(); onEdit(tournament); }}
          >
            <Pencil size={14} />
          </Button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar size={13} className="flex-shrink-0" />
            <span>{formatDate(tournament.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={13} className="flex-shrink-0" />
            <span className="truncate">{tournament.location}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end text-xs text-muted-foreground group-hover:text-gold/70 transition-colors">
          <span>View leaderboard</span>
          <ChevronRight size={13} />
        </div>
      </CardContent>
    </Card>
  );
}
