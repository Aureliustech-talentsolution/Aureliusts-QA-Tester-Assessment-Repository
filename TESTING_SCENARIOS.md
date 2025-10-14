# 🎯 Guided Test Scenarios - 75 Minute QA Assessment

**Total Time: 50 minutes (10 minutes per scenario)**

Execute each scenario systematically and document any bugs found. Each scenario has **specific test steps** and **expected outcomes** to ensure comprehensive coverage.

---

## **Scenario 1: User Authentication Testing (10 minutes)**

### **Objective:** Test login functionality and authentication edge cases

### **Test Steps:**
1. **Valid Login Test (3 minutes)**
   - Navigate to the login page
   - Enter email: `demo@example.com`, password: `demo123`
   - Click "Sign In"
   - ✅ **Expected**: Successfully logged in, redirected to dashboard

2. **Invalid Credentials Test (3 minutes)**
   - Logout if logged in
   - Try login with: `demo@example.com`, password: `wrongpass`
   - Try login with: `wrong@email.com`, password: `demo123`
   - ✅ **Expected**: Clear error messages, no system crash

3. **Password Field Validation (4 minutes)**
   - Navigate to registration (if available) or test password fields
   - Try various password lengths (1 char, 2 chars, 3 chars, 8 chars)
   - Test special characters in passwords
   - ✅ **Expected**: Consistent validation rules, clear feedback

### **🔍 Look For:**
- Authentication bypass attempts
- Password validation inconsistencies
- Error message clarity
- Session management issues

---

## **Scenario 2: Task Creation & Management (10 minutes)**

### **Objective:** Test core CRUD operations and data validation

### **Test Steps:**
1. **Basic Task Creation (3 minutes)**
   - Click "Add Task" or "Add New Task"
   - Create task with: Title: "Test Task 1", Description: "Basic test", Priority: "High"
   - ✅ **Expected**: Task appears in list immediately

2. **Task with Due Date (3 minutes)**
   - Create task with title: "Date Test"
   - Set due date to: February 30, 2024 (invalid date)
   - Set due date to: December 31, 2025 (valid future date)
   - ✅ **Expected**: System should reject invalid dates

3. **Task Status Updates (4 minutes)**
   - Change task status from "Pending" to "In Progress" to "Completed"
   - Check if completion timestamp is recorded
   - Edit an existing task and modify all fields
   - Delete a task you created
   - ✅ **Expected**: All operations work smoothly, data persists

### **🔍 Look For:**
- Date validation failures
- Data not saving properly
- Status change logic issues
- Completion timestamp bugs

---

## **Scenario 3: Search & Filter Functionality (10 minutes)**

### **Objective:** Test search capabilities and filtering logic

### **Test Steps:**
1. **Basic Search Testing (3 minutes)**
   - Create 2-3 tasks with different titles
   - Search for existing task titles
   - Search for partial matches
   - ✅ **Expected**: Relevant results returned

2. **Special Character Search (4 minutes)**
   - Create tasks with titles: "Meeting @3pm", "Bug #123", "50% Complete"
   - Search for: `@3pm`, `#123`, `50%`
   - Search for: `@urgent`, `#bug`, `test%`
   - ✅ **Expected**: Search should handle special characters properly

3. **Filter Combinations (3 minutes)**
   - Use priority filters (High, Medium, Low)
   - Use status filters (Pending, In Progress, Completed)
   - Combine multiple filters
   - Clear all filters
   - ✅ **Expected**: Filters work independently and in combination

### **🔍 Look For:**
- Search failures with special characters
- Filter logic errors
- No results vs error states
- Performance issues with searches

---

## **Scenario 4: Bulk Operations Testing (10 minutes)**

### **Objective:** Test multi-select operations and data integrity

### **Test Steps:**
1. **Task Selection (3 minutes)**
   - Create 4-5 test tasks
   - Select individual tasks using checkboxes
   - Use "Select all" functionality
   - Deselect individual items
   - ✅ **Expected**: Selection state accurately tracked

2. **Bulk Delete Operations (5 minutes)**
   - Select 2-3 tasks
   - Use "Delete Selected" button
   - Confirm deletion in dialog
   - Verify tasks are actually deleted
   - Try bulk delete with mixed task types (completed/pending)
   - ✅ **Expected**: Selected tasks deleted, others remain

3. **Edge Cases (2 minutes)**
   - Try bulk delete with no selections
   - Try bulk delete of all tasks
   - Cancel bulk delete operation
   - ✅ **Expected**: Appropriate handling of edge cases

### **🔍 Look For:**
- Bulk operations failing silently
- Incorrect selection counts
- Tasks not actually deleted
- UI state inconsistencies

---

## **Scenario 5: Mobile Responsiveness & Edge Cases (10 minutes)**

### **Objective:** Test UI adaptability and boundary conditions

### **Test Steps:**
1. **Mobile Layout Testing (4 minutes)**
   - Resize browser to mobile width (320px-768px)
   - Test all major functions on narrow screen
   - Create task with very long title and description
   - Navigate between pages on mobile
   - ✅ **Expected**: Usable interface at all screen sizes

2. **Long Content Handling (3 minutes)**
   - Create task with 500+ character description
   - Create task with very long title (100+ characters)
   - Test display of long content in list view
   - ✅ **Expected**: Text wraps properly, layout doesn't break

3. **Form Validation Edge Cases (3 minutes)**
   - Try creating task with empty title
   - Try creating task with only spaces in title
   - Test maximum character limits in all fields
   - Submit forms with JavaScript disabled (if possible)
   - ✅ **Expected**: Proper validation and error handling

### **🔍 Look For:**
- Layout breaking on small screens
- Text overflow issues
- Form validation bypasses
- Accessibility problems

---

## **📝 Documentation Guidelines**

### **Documentation Format:**
We provide a comprehensive template (`templates/assessment-report.md`) to help structure your findings, but you're welcome to use any format that works best for you (Word doc, your own template, etc.).

### **For Each Bug Found:**
**Essential Information to Include** (regardless of format):
1. **Scenario number** where bug was found
2. **Specific steps** that caused the issue
3. **Expected vs Actual** behavior
4. **Severity**: Critical/High/Medium/Low
5. **Screenshot or description** of the issue

**Format Flexibility**: Use whatever documentation style allows you to clearly communicate your findings. The goal is comprehensive, readable results - not template compliance.

### **Priority Classification:**
- **Critical**: System crashes, data loss, security issues
- **High**: Major functionality broken, user can't complete tasks
- **Medium**: Functionality works but with issues, workarounds exist
- **Low**: Minor UI issues, cosmetic problems

### **Time Management Tips:**
- Spend **8 minutes testing** + **2 minutes documenting** per scenario
- If you find a major bug, note it quickly and continue testing
- Focus on **systematic execution** rather than deep investigation
- Use the final 15 minutes for comprehensive documentation

---

## **🎯 Success Criteria**

**Excellent Performance:**
- Execute all 5 scenarios completely
- Find 6+ bugs across different severity levels
- Demonstrate systematic testing approach
- Clear, actionable bug reports

**Good Performance:**
- Complete 4+ scenarios
- Find 4-5 bugs with good documentation
- Show understanding of testing priorities

**Minimum Acceptable:**
- Complete 3+ scenarios
- Find 3+ bugs with basic documentation
- Show basic testing methodology

---

**Remember: Quality over quantity. Focus on thorough execution of each scenario rather than rushing through all of them.**