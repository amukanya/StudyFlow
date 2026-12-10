import { useState } from 'react'

function Courses({ courses, onCoursesChange }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [editingId, setEditingId] = useState(null)

  function saveCourses(updatedCourses) {
    onCoursesChange(updatedCourses)

    localStorage.setItem(
      'studyflow-courses',
      JSON.stringify(updatedCourses)
    )
  }

  function addCourse(event) {
    event.preventDefault()

    if (!name.trim() || !code.trim()) return

    const normalizedCode = code.trim().toUpperCase()

    const duplicateCourse = courses.some(
      course =>
        course.id !== editingId &&
        course.code.replace(/\s+/g, '').toUpperCase() ===
        normalizedCode.replace(/\s+/g, '')
    )

    if (duplicateCourse) {
      alert('This course has already been added.')
      return
    }

    if (editingId) {
      saveCourses(
        courses.map(course =>
          course.id === editingId
            ? {
                ...course,
                name: name.trim(),
                code: normalizedCode
              }
            : course
        )
      )
    } else {
      const newCourse = {
        id: crypto.randomUUID(),
        name: name.trim(),
        code: normalizedCode
      }

      saveCourses([...courses, newCourse])
    }

    cancelEdit()
  }

  function editCourse(course) {
    setEditingId(course.id)
    setName(course.name)
    setCode(course.code)
  }

  function cancelEdit() {
    setEditingId(null)
    setName('')
    setCode('')
  }

  function removeCourse(id) {
    const selectedCourse = courses.find(
      course => course.id === id
    )

    if (!selectedCourse) return

    const confirmed = window.confirm(
      `Are you sure you want to remove ${selectedCourse.code}?\n\n` +
      'All assignments and study sessions associated with this course ' +
      'will also be permanently deleted.'
    )

    if (!confirmed) return

    const assignments = JSON.parse(
      localStorage.getItem('studyflow-assignments') || '[]'
    )

    const sessions = JSON.parse(
      localStorage.getItem('studyflow-sessions') || '[]'
    )

    const updatedAssignments = assignments.filter(
      assignment => assignment.course !== id
    )

    const updatedSessions = sessions.filter(
      session => session.courseId !== id
    )

    localStorage.setItem(
      'studyflow-assignments',
      JSON.stringify(updatedAssignments)
    )

    localStorage.setItem(
      'studyflow-sessions',
      JSON.stringify(updatedSessions)
    )

    saveCourses(courses.filter(course => course.id !== id))

    if (editingId === id) {
      cancelEdit()
    }

    window.dispatchEvent(new Event('studyflow-data-changed'))
  }

  return (
    <section className="courses-section">
      <h2>My Courses</h2>
      <p>Add and manage your classes.</p>

      <form onSubmit={addCourse} className="course-form">
        <input
          type="text"
          placeholder="Course Name"
          aria-label="Course Name"
          value={name}
          onChange={event => setName(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Course Code (e.g. CSCE 3444)"
          aria-label="Course Code"
          value={code}
          onChange={event => setCode(event.target.value)}
          required
        />

        <button type="submit">
          {editingId ? 'Save Changes' : 'Add Course'}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="course-list">
        {courses.length === 0 ? (
          <p>No courses added yet.</p>
        ) : (
          courses.map(course => (
            <div key={course.id} className="course-item">
              <div>
                <h3>{course.code}</h3>
                <p>{course.name}</p>
              </div>

              <div className="course-actions">
                <button
                  type="button"
                  onClick={() => editCourse(course)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => removeCourse(course.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Courses