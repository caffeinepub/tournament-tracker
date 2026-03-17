import Map "mo:core/Map";
import List "mo:core/List";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type StudentID = Nat;
  type TournamentID = Nat;
  type ParticipationID = Nat;

  type Student = {
    id : StudentID;
    fullName : Text;
    grade : Text;
    contactInfo : ?Text;
    createdBy : Principal;
    createdAt : Int;
  };

  type Tournament = {
    id : TournamentID;
    name : Text;
    sport : Text;
    date : Int; // Changed from Time.Time to Int
    location : Text;
    createdBy : Principal;
    createdAt : Int;
  };

  type Participation = {
    id : ParticipationID;
    studentId : StudentID;
    tournamentId : TournamentID;
    position : ?Nat;
    score : ?Nat;
    notes : ?Text;
    createdBy : Principal;
    createdAt : Int;
  };

  let students = Map.empty<StudentID, Student>();
  let tournaments = Map.empty<TournamentID, Tournament>();
  let participations = Map.empty<ParticipationID, Participation>();

  var nextStudentId = 0;
  var nextTournamentId = 0;
  var nextParticipationId = 0;

  // Create operations
  public shared ({ caller }) func createStudent(fullName : Text, grade : Text, contactInfo : ?Text) : async StudentID {
    let id = nextStudentId;
    nextStudentId += 1;

    let student : Student = {
      id;
      fullName;
      grade;
      contactInfo;
      createdBy = caller;
      createdAt = 0;
    };

    students.add(id, student);
    id;
  };

  public shared ({ caller }) func createTournament(name : Text, sport : Text, date : Int, location : Text) : async TournamentID {
    let id = nextTournamentId;
    nextTournamentId += 1;

    let tournament : Tournament = {
      id;
      name;
      sport;
      date;
      location;
      createdBy = caller;
      createdAt = 0;
    };

    tournaments.add(id, tournament);
    id;
  };

  public shared ({ caller }) func createParticipation(studentId : StudentID, tournamentId : TournamentID, position : ?Nat, score : ?Nat, notes : ?Text) : async ParticipationID {
    if (not students.containsKey(studentId)) {
      Runtime.trap("Student does not exist");
    };

    if (not tournaments.containsKey(tournamentId)) {
      Runtime.trap("Tournament does not exist");
    };

    let id = nextParticipationId;
    nextParticipationId += 1;

    let participation : Participation = {
      id;
      studentId;
      tournamentId;
      position;
      score;
      notes;
      createdBy = caller;
      createdAt = 0;
    };

    participations.add(id, participation);
    id;
  };

  // Read operations
  public query ({ caller }) func getStudent(id : StudentID) : async Student {
    switch (students.get(id)) {
      case (null) {
        Runtime.trap("Student not found");
      };
      case (?student) { student };
    };
  };

  public query ({ caller }) func getTournament(id : TournamentID) : async Tournament {
    switch (tournaments.get(id)) {
      case (null) {
        Runtime.trap("Tournament not found");
      };
      case (?tournament) { tournament };
    };
  };

  public query ({ caller }) func getParticipation(id : ParticipationID) : async Participation {
    switch (participations.get(id)) {
      case (null) {
        Runtime.trap("Participation not found");
      };
      case (?participation) { participation };
    };
  };

  public query ({ caller }) func getAllParticipationsForStudent(studentId : StudentID) : async [Participation] {
    let list = List.empty<Participation>();
    participations.values().forEach(
      func(participation) {
        if (participation.studentId == studentId) {
          list.add(participation);
        };
      }
    );
    list.toArray();
  };

  public query ({ caller }) func getAllParticipationsForTournament(tournamentId : TournamentID) : async [Participation] {
    let list = List.empty<Participation>();
    participations.values().forEach(
      func(participation) {
        if (participation.tournamentId == tournamentId) {
          list.add(participation);
        };
      }
    );
    list.toArray();
  };

  func checkPermission(_creator : Principal, _caller : Principal) {
    // Placeholder for permission logic
    ();
  };

  // Update operations
  public shared ({ caller }) func updateStudent(id : StudentID, fullName : Text, grade : Text, contactInfo : ?Text) : async () {
    switch (students.get(id)) {
      case (null) {
        Runtime.trap("Student not found");
      };
      case (?student) {
        checkPermission(student.createdBy, caller);
        let updatedStudent : Student = {
          id;
          fullName;
          grade;
          contactInfo;
          createdBy = student.createdBy;
          createdAt = student.createdAt;
        };
        students.add(id, updatedStudent);
      };
    };
  };

  public shared ({ caller }) func updateTournament(id : TournamentID, name : Text, sport : Text, date : Int, location : Text) : async () {
    switch (tournaments.get(id)) {
      case (null) {
        Runtime.trap("Tournament not found");
      };
      case (?tournament) {
        checkPermission(tournament.createdBy, caller);
        let updatedTournament : Tournament = {
          id;
          name;
          sport;
          date;
          location;
          createdBy = tournament.createdBy;
          createdAt = tournament.createdAt;
        };
        tournaments.add(id, updatedTournament);
      };
    };
  };

  public shared ({ caller }) func updateParticipation(id : ParticipationID, position : ?Nat, score : ?Nat, notes : ?Text) : async () {
    switch (participations.get(id)) {
      case (null) {
        Runtime.trap("Participation not found");
      };
      case (?participation) {
        checkPermission(participation.createdBy, caller);
        let updatedParticipation : Participation = {
          id = participation.id;
          studentId = participation.studentId;
          tournamentId = participation.tournamentId;
          position;
          score;
          notes;
          createdBy = participation.createdBy;
          createdAt = participation.createdAt;
        };
        participations.add(id, updatedParticipation);
      };
    };
  };

  // Utility query functions
  public query ({ caller }) func allStudents() : async [Student] {
    students.values().toArray();
  };

  public query ({ caller }) func allTournaments() : async [Tournament] {
    tournaments.values().toArray();
  };

  public query ({ caller }) func allParticipationsByDate() : async [Participation] {
    participations.values().toArray().sort(
      func(p1, p2) {
        Int.compare(p1.createdAt, p2.createdAt);
      }
    );
  };
};
