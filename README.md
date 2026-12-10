
# StudyFlow

A student-focused academic planning and productivity application designed to help college students organize coursework, manage assignments, plan study sessions, and monitor academic progress.

## Project Information

- **Developer:** Andy Mukanya
- **Course:** CSCE 3444 – Software Engineering
- **University:** University of North Texas
- **Semester:** Fall 2026
- **Project Type:** Individual Software Engineering Project

## Features

### Course Management
- Add, edit, and remove courses.
- Prevent duplicate course codes.
- Confirm course deletion.
- Automatically remove associated assignments and study sessions when deleting a course.

### Assignment Management
- Create, edit, and remove assignments.
- Associate assignments with courses.
- Manage due dates.
- Mark assignments as completed or pending.

### Study Planning
- Create, edit, and remove study sessions.
- Associate sessions with courses.
- Set study dates and durations.
- Track session completion.

### Progress Tracking
- Monitor assignment and study session completion.
- Automatically calculate overall progress.
- Display progress through a visual progress bar.

### User Interface
- Welcome page.
- Registration, login, and password recovery interfaces.
- Dashboard preview.
- Responsive dashboard layout.
- Local data persistence across browser refreshes.

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Browser LocalStorage
- Git and GitHub
- Figma
- Trello

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/amukanya/StudyFlow.git
cd StudyFlow
npm install
npm run dev
```

Open the local URL displayed in the terminal and select **Preview Dashboard** to access the application.

### Production Build

```bash
npm run build
npm run preview
```

## Data Storage

The current implementation uses browser LocalStorage to persist courses, assignments, and study sessions. No external database is required.

## Current Limitations

- Authentication interfaces are prototypes without backend integration.
- Data is stored locally rather than synchronized across devices.
- Study sessions are scheduled manually.

## Future Improvements

- Secure user authentication.
- Cloud database integration.
- Intelligent study scheduling.
- Calendar integration.
- Deadline reminders and notifications.
- Advanced academic performance analytics.
- Cross-device synchronization.

## Project Management

The project follows an iterative software engineering approach involving requirements analysis, system design, implementation, testing, and refinement.

Trello Board: https://trello.com/b/yIFl0vis

## Author

Andy Mukanya

Computer Science – University of North Texas

Fall 2026
