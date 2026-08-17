// type total number of student managed by teacher
export interface totalTeacher{
    TotalStudents : number;
    TotalClasses : number;
    TotalSubjects : number;
    AverageScore : number;
}
// type info teacher
export interface infoTeacher{
    TeacherCode : string;
    FullName : string;
    Gender : number;
    Birthday : string;
    Phone : string;
    Email : string;
    Address : string;
}