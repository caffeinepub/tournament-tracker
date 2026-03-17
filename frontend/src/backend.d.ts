import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ParticipationID = bigint;
export type TournamentID = bigint;
export interface Tournament {
    id: TournamentID;
    date: bigint;
    name: string;
    createdAt: bigint;
    createdBy: Principal;
    sport: string;
    location: string;
}
export type StudentID = bigint;
export interface Participation {
    id: ParticipationID;
    studentId: StudentID;
    createdAt: bigint;
    createdBy: Principal;
    score?: bigint;
    notes?: string;
    position?: bigint;
    tournamentId: TournamentID;
}
export interface Student {
    id: StudentID;
    contactInfo?: string;
    createdAt: bigint;
    createdBy: Principal;
    fullName: string;
    grade: string;
}
export interface backendInterface {
    allParticipationsByDate(): Promise<Array<Participation>>;
    allStudents(): Promise<Array<Student>>;
    allTournaments(): Promise<Array<Tournament>>;
    createParticipation(studentId: StudentID, tournamentId: TournamentID, position: bigint | null, score: bigint | null, notes: string | null): Promise<ParticipationID>;
    createStudent(fullName: string, grade: string, contactInfo: string | null): Promise<StudentID>;
    createTournament(name: string, sport: string, date: bigint, location: string): Promise<TournamentID>;
    getAllParticipationsForStudent(studentId: StudentID): Promise<Array<Participation>>;
    getAllParticipationsForTournament(tournamentId: TournamentID): Promise<Array<Participation>>;
    getParticipation(id: ParticipationID): Promise<Participation>;
    getStudent(id: StudentID): Promise<Student>;
    getTournament(id: TournamentID): Promise<Tournament>;
    updateParticipation(id: ParticipationID, position: bigint | null, score: bigint | null, notes: string | null): Promise<void>;
    updateStudent(id: StudentID, fullName: string, grade: string, contactInfo: string | null): Promise<void>;
    updateTournament(id: TournamentID, name: string, sport: string, date: bigint, location: string): Promise<void>;
}
