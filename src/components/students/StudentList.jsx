import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {students.length === 0 ? (
        <p className="text-center text-white/60 col-span-2 text-lg">
          🚀 No students yet. Add one above!
        </p>
      ) : (
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;