# QA Tester Assessment - Task Management Application

## Overview

Welcome to the QA Tester Assessment! This is a **75-minute guided evaluation** featuring a Task Management web application with intentional bugs for you to discover and report.

## Assessment Format: Guided Testing (75 minutes)

This assessment uses a **structured approach** with specific scenarios to ensure comprehensive evaluation within the time limit:

- **Setup & Login**: 10 minutes
- **Guided Test Scenarios**: 50 minutes (5 scenarios × 10 minutes each)
- **Documentation**: 15 minutes

## Assessment Objectives

- Demonstrate systematic testing approach
- Identify functional and usability bugs
- Show clear communication in bug reporting
- Execute guided test scenarios effectively
- Find critical issues within time constraints

## 📚 Before You Begin

**📖 Essential Reading**:
- **[Assessment Instructions](documentation/assessment-instructions.md)** - Complete guide to the evaluation process
- **[Application Overview](documentation/application-overview.md)** - Detailed context about the app you're testing

These documents provide crucial context about what you're testing and how to approach the assessment professionally.

## Application Features

The Task Management App includes:

- **User Authentication**: Login system with demo credentials
- **Task Management**: Create, edit, delete, and organize tasks
- **Task Properties**: Title, description, priority, due dates, status
- **Search & Filter**: Search tasks and filter by criteria
- **Bulk Operations**: Select and delete multiple tasks
- **Responsive Design**: Mobile and desktop compatibility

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

Use these credentials to login (registration testing not required):
- **Email**: demo@example.com
- **Password**: demo123

## Assessment Instructions

**📋 Detailed Instructions**: See [Assessment Instructions](documentation/assessment-instructions.md) for comprehensive guidance and context.

### ⏱️ Time Management (75 minutes total)

**Phase 1: Setup & Initial Login (10 minutes)**
1. Clone repository and install dependencies (5 minutes)
2. Start application and login with demo credentials (3 minutes)
3. Quick navigation overview (2 minutes)

**Phase 2: Guided Test Scenarios (50 minutes)**
Execute the 5 specific test scenarios in `TESTING_SCENARIOS.md`:
1. **User Authentication Testing** (10 minutes)
2. **Task Creation & Management** (10 minutes)
3. **Search & Filter Functionality** (10 minutes)
4. **Bulk Operations Testing** (10 minutes)
5. **Mobile Responsiveness & Edge Cases** (10 minutes)

**Phase 3: Complete Assessment Report (15 minutes)**
- Fill in the comprehensive `assessment-report.md` template
- Document all findings from the 5 scenarios
- Provide final recommendations and summary analysis

### Deliverables

**Assessment Report**: We recommend using the provided `templates/assessment-report.md` template.

**Template Features** (if using the provided template):
- ✅ **Scenario-by-scenario testing notes** for each of the 5 guided scenarios
- ✅ **Detailed bug reporting sections** for each scenario
- ✅ **Summary analysis** with bug counts and completion status
- ✅ **Critical findings** and overall recommendations
- ✅ **Self-assessment** and reflection sections

**📝 Documentation Flexibility**:
The provided template is a **suggested guide** to help you structure your findings effectively. You're welcome to submit your assessment in any format (Word document, your own template, bullet points, etc.) as long as your submission:
- ✅ Covers findings from the 5 guided test scenarios
- ✅ Includes clear bug reports with reproduction steps
- ✅ Provides overall assessment and recommendations
- ✅ Is well-organized and easy to read

**What matters most**: Clear communication of your testing approach, findings, and insights - not adherence to a specific format.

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

## Submission & Contact Information

### 📁 **Deliverables Folder**
Place all your completed assessment materials in the `deliverables/` folder:
- Your assessment report (any format: .md, .docx, .pdf, etc.)
- Supporting screenshots or documentation
- Use your name in filenames: `[YourName]_QA_Assessment_Report.*`

**📋 Detailed submission instructions**: See `deliverables/README.md` for complete guidance.

### 📦 **How to Submit**
1. **Complete your assessment** and place all files in `deliverables/` folder
2. **Create ZIP file** of the **entire project folder**
3. **Name ZIP file**: `[YourName]_QA_Assessment.zip`
4. **Email ZIP file** to **both contacts** with subject: `QA Assessment Submission - [Your Full Name]`

### 📧 **Contact Information**
**Submit to BOTH**:
- **terrence@aureliusts.com**
- **anika@aureliusts.com**

### ❓ **Questions & Support**
For any questions during the assessment, contact the same emails above.

**Subject Line Format**: `QA Assessment - [Your Name] - [Submission/Question]`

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