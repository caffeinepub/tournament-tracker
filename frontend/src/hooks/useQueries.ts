import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Student, Tournament, Participation, StudentID, TournamentID, ParticipationID } from '../backend';

// ─── Students ───────────────────────────────────────────────────────────────

export function useAllStudents() {
  const { actor, isFetching } = useActor();
  return useQuery<Student[]>({
    queryKey: ['students'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.allStudents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStudent(id: StudentID | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Student>({
    queryKey: ['student', id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) throw new Error('No actor or id');
      return actor.getStudent(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateStudent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { fullName: string; grade: string; contactInfo: string | null }) => {
      if (!actor) throw new Error('No actor');
      return actor.createStudent(data.fullName, data.grade, data.contactInfo);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['students'] }),
  });
}

export function useUpdateStudent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { id: StudentID; fullName: string; grade: string; contactInfo: string | null }) => {
      if (!actor) throw new Error('No actor');
      return actor.updateStudent(data.id, data.fullName, data.grade, data.contactInfo);
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ['students'] });
      qc.invalidateQueries({ queryKey: ['student', vars.id.toString()] });
    },
  });
}

export function useDeleteStudent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  // Backend doesn't have deleteStudent, we'll handle gracefully
  return useMutation({
    mutationFn: async (_id: StudentID) => {
      // No delete endpoint available
      throw new Error('Delete student not supported by backend');
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['students'] }),
  });
}

// ─── Tournaments ─────────────────────────────────────────────────────────────

export function useAllTournaments() {
  const { actor, isFetching } = useActor();
  return useQuery<Tournament[]>({
    queryKey: ['tournaments'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.allTournaments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTournament(id: TournamentID | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Tournament>({
    queryKey: ['tournament', id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) throw new Error('No actor or id');
      return actor.getTournament(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateTournament() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; sport: string; date: bigint; location: string }) => {
      if (!actor) throw new Error('No actor');
      return actor.createTournament(data.name, data.sport, data.date, data.location);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tournaments'] }),
  });
}

export function useUpdateTournament() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { id: TournamentID; name: string; sport: string; date: bigint; location: string }) => {
      if (!actor) throw new Error('No actor');
      return actor.updateTournament(data.id, data.name, data.sport, data.date, data.location);
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ['tournaments'] });
      qc.invalidateQueries({ queryKey: ['tournament', vars.id.toString()] });
    },
  });
}

// ─── Participations ──────────────────────────────────────────────────────────

export function useAllParticipations() {
  const { actor, isFetching } = useActor();
  return useQuery<Participation[]>({
    queryKey: ['participations'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.allParticipationsByDate();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useParticipationsForStudent(studentId: StudentID | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Participation[]>({
    queryKey: ['participations', 'student', studentId?.toString()],
    queryFn: async () => {
      if (!actor || studentId === null) return [];
      return actor.getAllParticipationsForStudent(studentId);
    },
    enabled: !!actor && !isFetching && studentId !== null,
  });
}

export function useParticipationsForTournament(tournamentId: TournamentID | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Participation[]>({
    queryKey: ['participations', 'tournament', tournamentId?.toString()],
    queryFn: async () => {
      if (!actor || tournamentId === null) return [];
      return actor.getAllParticipationsForTournament(tournamentId);
    },
    enabled: !!actor && !isFetching && tournamentId !== null,
  });
}

export function useCreateParticipation() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      studentId: StudentID;
      tournamentId: TournamentID;
      position: bigint | null;
      score: bigint | null;
      notes: string | null;
    }) => {
      if (!actor) throw new Error('No actor');
      return actor.createParticipation(data.studentId, data.tournamentId, data.position, data.score, data.notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['participations'] });
    },
  });
}

export function useUpdateParticipation() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: ParticipationID;
      position: bigint | null;
      score: bigint | null;
      notes: string | null;
    }) => {
      if (!actor) throw new Error('No actor');
      return actor.updateParticipation(data.id, data.position, data.score, data.notes);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['participations'] });
    },
  });
}
