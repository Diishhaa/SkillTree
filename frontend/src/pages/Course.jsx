import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import DialogBox from "../components/DialogBox.jsx";
import Navbar from "../components/Navbar.jsx";
import PixelButton from "../components/PixelButton.jsx";
import SkillTreeGraph from "../components/SkillTreeGraph.jsx";
import { getCourses, getSkillTree } from "../utils/api.js";

export default function Course() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const [skillTree, setSkillTree] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("last_course_id", String(courseId));

    const loadCourse = async () => {
      try {
        const [treeData, coursesData] = await Promise.all([
          getSkillTree(courseId),
          getCourses(),
        ]);
        setSkillTree(treeData);
        setCourses(coursesData);
      } catch (requestError) {
        setError(requestError.message || "Unable to load course.");
      }
    };

    loadCourse();
  }, [courseId]);

  const course = useMemo(
    () => courses.find((item) => String(item.id) === String(courseId)),
    [courseId, courses],
  );

  return (
    <div className="page-shell" style={{ padding: 0 }}>
      <Navbar />
      <div className="app-content">
        {error ? <DialogBox message={error} type="error" /> : null}
        <div className="page-header">
          <div className="stack-md">
            <Link to="/dashboard">← BACK TO DASHBOARD</Link>
            <h1 className="pixel-title" style={{ textAlign: "left" }}>
              {course?.title || "COURSE"}
            </h1>
          </div>
          <PixelButton onClick={() => navigate("/dashboard")}>BACK</PixelButton>
        </div>

        <SkillTreeGraph topics={skillTree} courseId={courseId} />

        <section className="pixel-panel stack-lg">
          <h2 className="section-title">MODULE LEGEND</h2>
          <div className="course-legend">
            {(course?.modules || []).map((module) => (
              <div key={module.id} className="legend-item">
                <span>{module.title}</span>
                <span>{module.topics.length} TOPICS</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
