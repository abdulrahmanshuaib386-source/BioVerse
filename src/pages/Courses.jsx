import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  Search,
  BookOpen,
  Clock,
  GraduationCap,
  ArrowUpRight,
  Filter,
  Library,
  X,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";

import {
  getAllCourses,
  searchCourses,
  getAllDisciplines,
} from "../services/curriculumService";

import "../styles/courses.css";

const levels = [
  "All Levels",
  "foundation",
  "100L",
  "200L",
  "300L",
  "400L",
  "postgraduate",
  "research",
];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");

  const selectedDiscipline = searchParams.get("discipline") || "";

  const allCourses = useMemo(() => getAllCourses(), []);
  const disciplines = useMemo(() => getAllDisciplines(), []);

  const filteredCourses = useMemo(() => {
    let results = searchCourses(searchTerm);

    if (selectedDiscipline) {
      results = results.filter(
        (course) => course.disciplineId === selectedDiscipline
      );
    }

    if (selectedLevel !== "All Levels") {
      results = results.filter(
        (course) =>
          course.level?.toLowerCase() === selectedLevel.toLowerCase()
      );
    }

    return results;
  }, [searchTerm, selectedDiscipline, selectedLevel]);

  const selectedDisciplineName = disciplines.find(
    (discipline) => discipline.id === selectedDiscipline
  )?.name;

  function clearFilters() {
    setSearchTerm("");
    setSelectedLevel("All Levels");
    setSearchParams({});
  }

  return (
    <main className="courses-page">
      <PageHeader
        eyebrow="STRUCTURED SCIENTIFIC LEARNING"
        title="Explore Courses"
        description="Build your scientific knowledge through organised courses across the life sciences."
        breadcrumbs={[
          { label: "Dashboard", path: "/dashboard" },
          { label: "Courses" },
        ]}
      />

      <section className="courses-hero">
        <div className="courses-hero-content">
          <span>
            <Library size={15} />
            THE BIOVERSE COURSE LIBRARY
          </span>

          <h2>Knowledge grows when curiosity meets structure.</h2>

          <p>
            Explore scientific subjects, develop essential
            concepts and progress through structured learning
            experiences.
          </p>
        </div>

        <div className="courses-hero-stat">
          <BookOpen size={29} />
          <strong>{allCourses.length}</strong>
          <span>Available Courses</span>
        </div>
      </section>

      <section className="courses-toolbar">
        <div className="courses-search">
          <Search size={19} />

          <input
            type="search"
            placeholder="Search courses, topics or disciplines..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search courses"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="courses-filter">
          <Filter size={17} />

          <select
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
            aria-label="Filter by education level"
          >
            {levels.map((level) => (
              <option value={level} key={level}>
                {level === "All Levels" ? level : level.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="courses-discipline-filters">
        <button
          type="button"
          className={!selectedDiscipline ? "active" : ""}
          onClick={() => setSearchParams({})}
        >
          All Disciplines
        </button>

        {disciplines.map((discipline) => (
          <button
            type="button"
            key={discipline.id}
            className={
              selectedDiscipline === discipline.id ? "active" : ""
            }
            onClick={() =>
              setSearchParams({ discipline: discipline.id })
            }
          >
            {discipline.name}
          </button>
        ))}
      </section>

      <section className="courses-results">
        <div className="courses-results-heading">
          <div>
            <span>YOUR LEARNING OPTIONS</span>

            <h2>
              {selectedDisciplineName
                ? `${selectedDisciplineName} Courses`
                : "Course Catalogue"}
            </h2>

            <p>
              {filteredCourses.length} course
              {filteredCourses.length === 1 ? "" : "s"} found
            </p>
          </div>

          {(searchTerm ||
            selectedDiscipline ||
            selectedLevel !== "All Levels") && (
            <button
              type="button"
              className="courses-clear-filters"
              onClick={clearFilters}
            >
              Clear filters
              <X size={15} />
            </button>
          )}
        </div>

        {filteredCourses.length === 0 ? (
          <EmptyState
            icon="search"
            title="No courses found"
            description="Try another search term or adjust your filters to discover available courses."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        ) : (
          <div className="courses-grid">
            {filteredCourses.map((course) => {
              const topics = course.topics || [];

              return (
                <article className="catalog-course-card" key={course.id}>
                  <div className="catalog-course-top">
                    <div className="catalog-course-icon">
                      <BookOpen size={24} />
                    </div>

                    <span className="catalog-course-level">
                      {course.level || "General"}
                    </span>
                  </div>

                  <div className="catalog-course-body">
                    <span className="catalog-course-discipline">
                      {course.disciplineName}
                    </span>

                    <h3>{course.title}</h3>

                    <p>
                      {course.description ||
                        `Explore essential concepts and topics in ${course.title}.`}
                    </p>
                  </div>

                  <div className="catalog-course-details">
                    <span>
                      <GraduationCap size={15} />
                      {course.level || "Open level"}
                    </span>

                    <span>
                      <BookOpen size={15} />
                      {topics.length} Topics
                    </span>

                    {course.duration && (
                      <span>
                        <Clock size={15} />
                        {course.duration}
                      </span>
                    )}
                  </div>

                  {topics.length > 0 && (
                    <div className="catalog-course-topics">
                      <span>WHAT YOU WILL EXPLORE</span>

                      <div>
                        {topics.slice(0, 3).map((topic, index) => (
                          <span key={`${course.id}-${index}`}>
                            {typeof topic === "string"
                              ? topic
                              : topic.title}
                          </span>
                        ))}

                        {topics.length > 3 && (
                          <span>+{topics.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  )}

                  <Link
                    to={`/courses/${course.id}`}
                    className="catalog-course-link"
                  >
                    Explore Course
                    <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}