import students from "../data";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";


function Home() {
    return (
        <div className="home-container">
            <h1>User Directory</h1>
            <div className="student-list">
                   {students.map((student) => (
                      <Link
                         key={student.id}
                         to={`/topic/${student.id}`}
                         className="student-card"
                    >
                        <span className="icon"><FaUserCircle /></span>
                        <span>{student.name}</span>
            
                </Link>
            ))}
            </div>
        </div>
    );
}

export default Home;