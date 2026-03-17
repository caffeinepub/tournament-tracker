import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Users, Plus, Search, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useAllStudents } from '../hooks/useQueries';
import StudentCard from '../components/StudentCard';
import StudentForm from '../components/StudentForm';
import type { Student } from '../backend';

export default function Students() {
  const { data: students = [], isLoading } = useAllStudents();
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const navigate = useNavigate();

  const filtered = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.grade.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (student: Student) => {
    setEditStudent(student);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditStudent(null);
    setFormOpen(true);
  };

  const handleClose = () => {
    setFormOpen(false);
    setEditStudent(null);
  };

  const handleCardClick = (student: Student) => {
    navigate({ to: '/students/$studentId', params: { studentId: student.id.toString() } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-5xl text-gold tracking-wide flex items-center gap-3">
            <Users size={36} className="text-gold" />
            Students
          </h1>
          <p className="text-muted-foreground mt-1">{students.length} registered student{students.length !== 1 ? 's' : ''}</p>
        </div>
        <Button
          onClick={handleAdd}
          className="bg-gold text-navy-dark hover:bg-gold-light font-bold gap-2 shadow-gold"
        >
          <Plus size={18} />
          Add Student
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name or grade..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-navy-card border-border focus:border-gold/50"
        />
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 w-full bg-navy-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <UserCircle size={56} className="text-muted-foreground mx-auto mb-4 opacity-30" />
          <p className="text-muted-foreground text-lg">
            {search ? 'No students match your search.' : 'No students yet. Add your first student!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((student) => (
            <StudentCard
              key={student.id.toString()}
              student={student}
              onEdit={handleEdit}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}

      <StudentForm open={formOpen} onClose={handleClose} student={editStudent} />
    </div>
  );
}
