import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Images
import course1 from "../../assets/courses-images/1.png";
import course2 from "../../assets/courses-images/2.png";
import course3 from "../../assets/courses-images/3.png";
import course4 from "../../assets/courses-images/4.png";
import course5 from "../../assets/courses-images/5.png";

const API = import.meta.env.VITE_API_URL;

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 🔁 Refresh token
  const refreshToken = async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    const response = await axios.post(
      `${API}/auth/refresh`,
      { refreshToken }
    );

    const newToken = response.data.token;
    localStorage.setItem("token", newToken);
    return newToken;
  };

  // 🧹 Remove duplicate courses
  const removeDuplicates = (courses) => {
    const map = new Map();
    courses.forEach((c) => map.set(c.id, c));
    return Array.from(map.values());
  };

  // 📚 Fetch purchased courses
  const fetchPurchasedCourses = async () => {
    try {
      let token = localStorage.getItem("token");

      const response = await axios.get(
        `${API}/purchased/purchased-courses`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setCourses(removeDuplicates(response.data));
    } catch (error) {
      if (error.response?.status === 401) {
        try {
          const newToken = await refreshToken();

          const retryResponse = await axios.get(
            `${API}/purchased/purchased-courses`,
            {
              headers: { Authorization: `Bearer ${newToken}` },
            }
          );

          setCourses(removeDuplicates(retryResponse.data));
        } catch (err) {
          console.error(err);
          setError("Session expired. Please login again.");
        }
      } else {
        console.error(error);
        setError("Error fetching purchased courses");
      }
    }
  };

  useEffect(() => {
    fetchPurchasedCourses();
  }, []);

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  // 🎨 Course image mapping
  const imageMap = {
    "Learn About Kafka and Node.js": course1,
    "React, but with webpack": course2,
    "Learn About Terraform in Depth": course3,
    "Kubernetes and Docker for deployment": course4,
    "Create your own Serverless web app": course5,
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course-player/${courseId}`);
  };

  return (
    <section className="py-4 flex flex-col items-center max-w-5xl mx-auto">
      <div className="mt-36 w-full">
        <h1 className="text-3xl font-bold text-center text-gray-100 mb-4">
          Your Purchased Courses 🎉
        </h1>

        <p className="mb-12 text-center text-gray-300">
          Gear up your development skills to next level
        </p>

        {courses.length === 0 ? (
          <p className="text-center text-gray-200">
            No courses found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-[#001313] text-green-300 shadow-sm shadow-green-300 rounded-sm hover:scale-105 transition"
              >
                <img
                  src={imageMap[course.name]}
                  alt={course.name}
                  className="w-full h-auto object-cover"
                />

                <div className="p-4">
                  <h2
                    className="text-xl font-semibold cursor-pointer"
                    onClick={() => handleCourseClick(course.id)}
                  >
                    {course.name}
                  </h2>

                  <p className="text-gray-200">
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyCourses;
