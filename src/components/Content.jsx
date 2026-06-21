import { useParams, Link } from "react-router-dom";
import  students  from "../data";
import { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaBirthdayCake,
  FaMapMarkerAlt,
  FaUniversity,
  FaUserGraduate,
  FaUserCircle
} from "react-icons/fa";

function Content() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    },1000);

    return () => clearTimeout(timer);
  },[]);

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if(loading){
    return (
      <div className="loading-container">
        <h2>Loading profile...</h2>
      </div>
    );
  }

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-icon">
          <FaUserCircle />
        </div>

        <h1 className="profile-name">
          {student.name}
        </h1>

        <p className="profile-about">
          {student.about}
        </p>

        <div className="profile-details">
          <p><FaEnvelope /> {student.email}</p>
          <p><FaBirthdayCake /> Age: {student.age}</p>
          <p><FaMapMarkerAlt /> {student.city}</p>
          <p><FaUniversity /> {student.college}</p>
          <p><FaUserGraduate /> {student.course}</p>
        </div>


          <Link to="/" className="back-btn">
           ← Back
          </Link>
      </div>
    </div>
  );
}

export default Content;