import { Pencil, GraduationCap, Phone, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Student } from '../backend';

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onClick: (student: Student) => void;
}

export default function StudentCard({ student, onEdit, onClick }: StudentCardProps) {
  return (
    <Card
      className="bg-navy-card border-border hover:border-gold/40 transition-all duration-200 hover:shadow-gold cursor-pointer group"
      onClick={() => onClick(student)}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
              <span className="font-display text-lg text-gold">
                {student.fullName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-foreground truncate group-hover:text-gold transition-colors">
                {student.fullName}
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                <GraduationCap size={13} className="text-muted-foreground flex-shrink-0" />
                <Badge variant="secondary" className="text-xs px-2 py-0 bg-secondary text-muted-foreground border-0">
                  {student.grade}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-gold hover:bg-gold/10"
              onClick={(e) => { e.stopPropagation(); onEdit(student); }}
            >
              <Pencil size={14} />
            </Button>
          </div>
        </div>

        {student.contactInfo && (
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <Phone size={12} />
            <span className="truncate">{student.contactInfo}</span>
          </div>
        )}

        <div className="mt-3 flex items-center justify-end text-xs text-muted-foreground group-hover:text-gold/70 transition-colors">
          <span>View profile</span>
          <ChevronRight size={13} />
        </div>
      </CardContent>
    </Card>
  );
}
