# QA Tester Assessment - Task Management Application

## Overview

Welcome to the QA Tester Assessment! This repository contains a Task Management web application that has been developed for the purpose of evaluating QA testing skills. The application contains intentional bugs and issues that you will need to identify, test, and report on.

## Assessment Objectives

- Demonstrate functional testing capabilities
- Show proficiency in test case creation and execution
- Identify usability issues and bugs
- Display clear communication in bug reporting
- Showcase systematic testing approach

## Application Features

The Task Management App includes:

- **User Authentication**: Registration and login system
- **Task Management**: Create, edit, delete, and organize tasks
- **Task Properties**: Title, description, priority, due dates, categories, status
- **Filtering & Search**: Search tasks and filter by various criteria
- **Bulk Operations**: Select and delete multiple tasks
- **Drag & Drop**: Reorder tasks by priority
- **Comments**: Add comments to tasks for collaboration
- **Dashboard**: Overview with task statistics and recent activity
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Git

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd QA-Tester-Assessment
   ```

2. Install dependencies:
   ```bash
   npm run install-deps
   ```

3. Start the application:
   ```bash
   npm run dev
   ```

4. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Demo Credentials

For testing purposes, you can use these demo credentials:
- **Email**: demo@example.com
- **Password**: demo123

Or create a new account to test the registration flow.

## Assessment Instructions

### Time Allocation (4-6 hours total)

1. **Phase 1: Exploratory Testing (2 hours)**
   - Get familiar with the application
   - Identify obvious bugs and usability issues
   - Test core user workflows

2. **Phase 2: Test Planning (1 hour)**
   - Create test cases for core functionality
   - Identify test scenarios and edge cases
   - Prioritize testing efforts

3. **Phase 3: Detailed Testing (2-3 hours)**
   - Execute planned test cases
   - Perform boundary and negative testing
   - Cross-browser/device testing if applicable

4. **Phase 4: Reporting (30 minutes)**
   - Summarize findings
   - Provide recommendations

### Deliverables

Use the provided templates in the `templates/` folder:

1. **Bug Reports**: Use `bug-report-template.md`
2. **Test Cases**: Use `test-case-template.xlsx`
3. **Assessment Summary**: Complete all sections in `assessment-deliverables.md`

### Areas to Focus On

- **Authentication Flow**: Registration, login, logout
- **Task CRUD Operations**: Create, read, update, delete tasks
- **Search & Filtering**: Test with various inputs including edge cases
- **Form Validation**: Test all input fields with valid/invalid data
- **User Interface**: Responsive design, usability, accessibility
- **Data Persistence**: Ensure data saves and loads correctly
- **Error Handling**: Test how the app handles errors
- **Performance**: Note any performance issues
- **Security**: Look for potential security concerns (in scope of QA testing)

### Testing Tips

- Test with different browsers if possible
- Try mobile/responsive views
- Test with various data inputs (special characters, long text, etc.)
- Test concurrent user scenarios if possible
- Pay attention to edge cases and boundary conditions
- Document both positive and negative test scenarios

## Submission

1. Complete all templates in the `templates/` folder
2. Place your completed deliverables in the `submission/` folder
3. Create a ZIP file of the entire project
4. Email the ZIP file to the designated contact

## Technical Stack

**Frontend:**
- React 18
- React Router for navigation
- React DnD for drag-and-drop
- Axios for API calls
- Date-fns for date formatting

**Backend:**
- Node.js with Express
- SQLite database
- JWT for authentication
- bcrypt for password hashing

## Architecture

```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   └── App.js
│   └── package.json
├── server/          # Express backend
│   ├── index.js
│   └── package.json
├── templates/       # Assessment templates
├── documentation/   # Additional docs
└── submission/      # Your completed work goes here
```

## Evaluation Criteria

Your assessment will be evaluated based on:

- **Bug Detection** (40%): Ability to find and classify bugs
- **Test Case Quality** (25%): Comprehensive, clear, executable test cases
- **Communication** (20%): Clear bug reports and recommendations
- **Testing Approach** (15%): Systematic methodology and risk assessment

## Support

If you encounter any setup issues or have questions about the assessment process, please reach out to the designated contact person.

---

**Important**: This application contains intentional bugs for assessment purposes. Your goal is to find and report on these issues as a professional QA tester would in a real-world scenario.

Good luck with your assessment!