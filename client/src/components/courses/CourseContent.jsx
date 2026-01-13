import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

const CourseContent = () => {
  const { id } = useParams();   // 👈 React Router v6
  const [course, setCourse] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourseContent = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${API}/course-content/course-content/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCourse(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load course content");
      }
    };

    fetchCourseContent();
  }, [id]);

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!course) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">{course.name}</h1>
      <p className="mb-4">{course.description}</p>

      {course.videoUrl && (
        <video
          src={course.videoUrl}
          controls
          className="w-full max-w-4xl rounded-lg"
        />
      )}
    </div>
  );
};

export default CourseContent;
