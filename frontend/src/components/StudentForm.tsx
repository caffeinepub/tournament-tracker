import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useCreateStudent, useUpdateStudent } from '../hooks/useQueries';
import type { Student } from '../backend';

interface StudentFormProps {
  open: boolean;
  onClose: () => void;
  student: Student | null;
}

export default function StudentForm({ open, onClose, student }: StudentFormProps) {
  const [fullName, setFullName] = useState('');
  const [grade, setGrade] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const createMutation = useCreateStudent();
  const updateMutation = useUpdateStudent();
  const isLoading = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (student) {
      setFullName(student.fullName);
      setGrade(student.grade);
      setContactInfo(student.contactInfo ?? '');
    } else {
      setFullName('');
      setGrade('');
      setContactInfo('');
    }
  }, [student, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !grade.trim()) return;

    try {
      if (student) {
        await updateMutation.mutateAsync({
          id: student.id,
          fullName: fullName.trim(),
          grade: grade.trim(),
          contactInfo: contactInfo.trim() || null,
        });
        toast.success('Student updated successfully');
      } else {
        await createMutation.mutateAsync({
          fullName: fullName.trim(),
          grade: grade.trim(),
          contactInfo: contactInfo.trim() || null,
        });
        toast.success('Student added successfully');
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
            {student ? 'Edit Student' : 'Add New Student'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {student ? 'Update student information below.' : 'Fill in the details to register a new student.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="fullName" className="text-foreground font-semibold">Full Name *</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. John Smith"
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="grade" className="text-foreground font-semibold">Grade / Class *</Label>
            <Input
              id="grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              placeholder="e.g. Grade 10, Class A"
              required
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contactInfo" className="text-foreground font-semibold">Contact Info <span className="text-muted-foreground font-normal">(optional)</span></Label>
            <Input
              id="contactInfo"
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
              placeholder="e.g. parent@email.com or phone number"
              className="bg-secondary border-border focus:border-gold/50"
            />
          </div>
          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="border-border">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !fullName.trim() || !grade.trim()}
              className="bg-gold text-navy-dark hover:bg-gold-light font-bold"
            >
              {isLoading && <Loader2 size={16} className="animate-spin mr-2" />}
              {student ? 'Save Changes' : 'Add Student'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
