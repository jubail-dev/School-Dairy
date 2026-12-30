Assignment: School Diary – AI-Powered School Student Digital Diary

Project Overview

Build a complete AI-Powered School Management & Student Digital Diary Platform that helps schools manage students, teachers, parents, academic activities, attendance, homework, examinations, results, extracurricular activities, and school communication through a centralized digital platform.

The platform should make school management easier, improve communication between teachers and parents, help students manage their studies, and provide administrators with intelligent insights into school operations.

The application must support exactly FIVE types of users:

Admin: Admin manages the complete school platform, users, academic structure, and administrative operations.

Teacher: Teacher manages assigned classes, subjects, attendance, daily diaries, homework, examinations, and student academic performance.

Student: Student accesses personal academic information, daily diaries, attendance, homework, study plans, examination schedules, and results.

Parent/Guardian: Parent monitors their children's academic activities, attendance, homework, results, leave applications, and school communications.

Activity Coordinator: Activity Coordinator manages extracurricular activities, sports, cultural programs, events, and student participation.

2. Layout & Page Structure

2.1 Navbar Requirements

Create a modern, professional, responsive navigation bar.

The navbar must include:

Website logo and brand name.

Home.

About Us.

Features.

Academic Activities.

Contact.

Login button.

Register button.

Authentication-Based Navbar

When a user is logged out:

Show Login and Register buttons.

Allow access to public pages.

When a user is logged in:

Hide Login and Register buttons.

Show a Dashboard link.

Show user profile information.

Show a profile dropdown with Profile and Logout options.

Show notification icon.

Dashboard link must redirect according to the logged-in user's role.

Role-Based Dashboard Redirect

Admin → /admin/dashboard

Teacher → /teacher/dashboard

Student → /student/dashboard

Parent → /parent/dashboard

Activity Coordinator → /coordinator/dashboard

2.2 Footer Requirements

Create a complete website footer containing:

Website logo.

Short description of the platform.

Quick navigation links.

Academic feature links.

Contact information.

School email address and phone number.

Social media links.

Privacy Policy.

Terms and Conditions.

Copyright information.

3. Authentication System

Use Better Auth for authentication and MongoDB for storing user information.

3.1 Registration and Login

Users should be able to log in using:

Email Address.

Password.

Google Authentication.

Public Registration

Public registration should only allow Student and Parent accounts, according to the school's registration policy.

Registration fields:

Full Name.

Email Address.

Password.

Phone Number.

Profile Image (optional).

Important Role Restrictions

Public users must not be able to select Admin, Teacher, or Activity Coordinator roles.

Admin accounts must be created through secure initial setup.

Only Admin can create Teacher accounts.

Only Admin can create Activity Coordinator accounts.

Parent accounts must be linked to verified Student accounts.

Students must be associated with their assigned class and section.

Users must not be able to change their own roles.

Admin can activate or deactivate accounts.

3.2 Authentication and Role-Based Access Control

Implement role-based authorization for all five user types.

Requirements:

Protect all dashboard pages.

Protect all private backend API endpoints.

Students cannot access other Students' private records.

Parents can only access their linked children's information.

Teachers can only manage their assigned classes and subjects.

Activity Coordinators can only manage authorized extracurricular activities.

Admin can access all administrative pages.

Unauthenticated users must be redirected to Login.

Redirect authenticated users to their respective dashboards.

Use secure session or JWT-based authentication compatible with Better Auth.

The backend must verify the authentication credentials before processing protected requests.

Never trust frontend role information without backend verification.

4. Public Website Requirements

The public website should introduce the school, explain the platform's features, and provide information about its academic and extracurricular activities.

All public content should be accessible without login.

4.1 Home Page

Create an attractive homepage for School Diary.

Section 1: Hero Section

Include:

Attractive heading.

Short description.

Relevant school education banner image.

Get Started button.

Explore Features button.

Button functionality:

Get Started → Login/Register.

Explore Features → Features section.

Section 2: Platform Features

Display important platform features:

Digital Student Diary.

Smart Attendance.

Homework Management.

Examination & Results.

Parent Communication.

AI Learning Assistant.

Section 3: Why Choose School Diary?

Display benefits:

Improved Parent-Teacher Communication.

Easy Academic Monitoring.

Digital Record Management.

Better Student Organization.

AI-Powered Learning Support.

Transparent Academic Progress.

Section 4: How It Works

Display the platform workflow:

Students and Parents register.

Admin creates academic structures.

Teachers manage daily academic activities.

Students access their learning information.

Parents monitor their children's progress.

AI Agents provide academic and administrative assistance.

Section 5: AI-Powered Education

Introduce the two AI Agents and explain their capabilities.

Section 6: Academic Activities

Display examples of:

Classroom Activities.

Sports.

Cultural Programs.

Science Fairs.

Educational Events.

Section 7: Additional Sections

Create any two additional relevant sections.

4.2 About Us Page

Route: /about

Display:

Platform introduction.

Mission and vision.

Educational objectives.

Digital education benefits.

AI-powered education approach.

4.3 Features Page

Route: /features

Display all major platform features using attractive cards.

Include:

Student Management.

Teacher Management.

Digital Diary.

Attendance.

Homework.

Study Planner.

Examination.

Results.

Extracurricular Activities.

AI Agents.

4.4 Contact Page

Route: /contact

Include:

Contact form.

School email.

Phone number.

Address.

Location information.

5. Dashboard Requirements

5.1 Admin Dashboard

Route: /admin/dashboard

Admin manages the complete School Diary platform.

A. Dashboard Overview

Display summary cards:

Total Students.

Total Teachers.

Total Parents.

Total Classes.

Total Sections.

Total Subjects.

Today's Attendance.

Pending Leave Applications.

Upcoming Examinations.

Total Extracurricular Activities.

Also display charts:

Monthly Student Attendance.

Class-Wise Student Distribution.

Examination Performance.

Gender/Student Enrollment Distribution, where appropriate.

Monthly Leave Applications.

Extracurricular Participation.

All statistics must be calculated using actual database records.

B. Manage Students

Route: /admin/students

Admin must be able to perform CRUD operations.

Create

Collect:

Full Name.

Student ID.

Email.

Phone Number.

Date of Birth.

Class.

Section.

Roll Number.

Admission Date.

Profile Image.

Parent/Guardian Information.

Account Status.

Read

View all Students.

Search Students.

Filter by Class.

Filter by Section.

View Student Details.

View Academic Information.

Update

Update Student Information.

Change Class or Section.

Update Parent Information.

Update Account Status.

Delete

Delete unused or eligible Student records.

Protect Students with important academic records from accidental deletion.

C. Manage Teachers

Route: /admin/teachers

Admin must be able to:

Create

Collect:

Full Name.

Email.

Phone Number.

Temporary Password.

Profile Image.

Qualification.

Designation.

Assigned Subjects.

Assigned Classes.

Read

View all Teachers.

View Teacher Details.

View Assigned Classes.

View Assigned Subjects.

View Teacher Activities.

Update

Update Teacher Information.

Assign or remove Classes.

Assign or remove Subjects.

Activate or deactivate accounts.

Delete

Delete unused Teacher accounts.

Deactivate Teachers who have existing academic records.

D. Manage Parents/Guardians

Route: /admin/parents

Admin must be able to:

View all Parents.

Search Parents.

View Parent Details.

View linked Students.

Link a Parent with a Student.

Update Parent Information.

Activate or deactivate accounts.

Remove incorrect Parent-Student associations.

Important:

A Parent may be linked to multiple Students, such as siblings.

A Parent must never access information belonging to another family's Students.

E. Manage Classes and Sections

Route: /admin/classes

Admin must be able to:

Create Classes.

View Classes.

Update Classes.

Delete unused Classes.

Create Sections.

Assign Teachers.

Assign Students.

View Class-Wise Student Lists.

Each Class must contain:

Class Name.

Class Code.

Description.

Active or Inactive Status.

Each Section must contain:

Section Name.

Associated Class.

Class Teacher.

Maximum Student Capacity.

Active or Inactive Status.

F. Manage Subjects

Route: /admin/subjects

Admin must be able to:

Create Subjects.

View Subjects.

Update Subjects.

Delete unused Subjects.

Assign Subjects to Classes.

Assign Teachers to Subjects.

Each Subject must contain:

Subject Name.

Subject Code.

Description.

Associated Class.

Subject Teacher.

Active or Inactive Status.

G. Manage Academic Sessions

Route: /admin/sessions

Admin must be able to:

Create Academic Sessions.

Set Session Start Date.

Set Session End Date.

Set Current Academic Session.

Activate or deactivate sessions.

View previous academic sessions.

Only one academic session should be marked as current at a time.

H. Manage School Timetable

Route: /admin/timetable

Admin must be able to:

Create Class Timetables.

Assign Subjects.

Assign Teachers.

Set Class Periods.

Set Break Times.

Update Timetables.

View Class-Wise Timetables.

Prevent conflicting Teacher and Classroom schedules.

I. Manage School Announcements

Route: /admin/announcements

Admin must be able to:

Create Announcements.

Edit Announcements.

Delete Announcements.

Set Announcement Titles.

Write Announcement Descriptions.

Upload Images or Attachments.

Select Target Audience.

Set Publishing Dates.

Set Expiration Dates.

Target audiences:

All Users.

Teachers.

Students.

Parents.

Activity Coordinators.

Selected Classes.

5.2 Teacher Dashboard

Route: /teacher/dashboard

The Teacher dashboard allows Teachers to manage assigned academic activities.

A. Dashboard Overview

Display summary cards:

Total Assigned Classes.

Total Assigned Subjects.

Total Students.

Today's Classes.

Pending Homework Reviews.

Upcoming Examinations.

Pending Leave Requests, where authorized.

Also display:

Today's Class Schedule.

Recent Diary Entries.

Attendance Summary.

Homework Overview.

Upcoming Academic Activities.

B. My Classes

Route: /teacher/classes

Display all classes assigned to the logged-in Teacher.

Each Class must display:

Class Name.

Section.

Total Students.

Assigned Subjects.

Class Schedule.

Teachers can only access their assigned classes.

C. Student Information

Route: /teacher/classes/[classId]/students

Teachers must be able to:

View assigned Students.

Search Students.

View Student Profiles.

View Academic Performance.

View Attendance Information.

Teachers must not modify sensitive Student account information.

D. Daily Digital Diary

Route: /teacher/diary

Teachers must be able to create daily academic diary entries.

Collect:

Class.

Section.

Subject.

Diary Date.

Lesson Topic.

Today's Class Activities.

Topics Covered.

Important Instructions.

Next Class Preparation.

Additional Notes.

Requirements:

Teachers can create diary entries for assigned classes and subjects.

Teachers can edit their own entries.

Teachers can view previous diary entries.

Teachers can search by date.

Students can view their class diary.

Parents can view their linked children's diary.

Diary entries must be associated with the correct academic session.

E. Attendance Management

Route: /teacher/attendance

Teachers must be able to take daily attendance for assigned classes.

Attendance statuses:

PRESENT.

ABSENT.

LATE.

LEAVE.

Requirements:

Display Students in a selected class and section.

Mark attendance for each Student.

Select Attendance Date.

Save attendance records.

Update attendance when authorized.

View previous attendance records.

Generate class-wise attendance summaries.

Important:

Prevent duplicate attendance records for the same Student, date, and relevant class session.

Teachers can only manage attendance for assigned classes.

Attendance changes should be recorded in an audit log.

Parents can view only their linked children's attendance.

F. Homework Management

Route: /teacher/homework

Teachers must be able to:

Create Homework.

Edit Homework.

Delete eligible Homework.

Upload Reference Files.

Set Submission Deadline.

Assign Homework to Classes.

Assign Homework to Subjects.

View Student Submissions.

Review Submitted Homework.

Add Feedback.

Assign Marks where applicable.

Each Homework must contain:

Title.

Description.

Class.

Section.

Subject.

Assigned Date.

Submission Deadline.

Attachment (optional).

Total Marks (optional).

Status.

G. Examination Management

Route: /teacher/examinations

Teachers must be able to:

View Assigned Examinations.

Create Questions or Question Drafts where authorized.

Enter Student Marks.

Update Marks before result publication.

Add Teacher Remarks.

View Class-Wise Results.

H. Leave Application Management

Route: /teacher/leave-applications

Where authorized, Teachers can:

View leave applications assigned for review.

Review Student attendance-related leave information.

Add remarks.

Forward applications to Admin.

Final leave approval and rejection must follow the school's configured approval policy.

5.3 Student Dashboard

Route: /student/dashboard

The Student dashboard allows Students to monitor their academic activities.

A. Dashboard Overview

Display summary cards:

Total Attendance Days.

Present Days.

Absent Days.

Attendance Percentage.

Pending Homework.

Completed Homework.

Upcoming Examinations.

Latest Examination Results.

Also display:

Today's Class Schedule.

Recent Daily Diary.

Upcoming Homework Deadlines.

Recent Announcements.

Academic Progress Overview.

All information must be calculated using the logged-in Student's own records.

B. My Digital Diary

Route: /student/diary

Students must be able to:

View Daily Diary Entries.

Filter by Date.

Filter by Subject.

View Lesson Topics.

View Class Instructions.

View Teacher Notes.

View Attached Resources.

Students cannot create or modify Teacher diary entries.

C. My Attendance

Route: /student/attendance

Display:

Attendance History.

Present Days.

Absent Days.

Late Days.

Leave Days.

Attendance Percentage.

Monthly Attendance Summary.

Students can only view their own attendance.

D. My Homework

Route: /student/homework

Students must be able to:

View Assigned Homework.

View Homework Details.

View Submission Deadlines.

Download Attachments.

Submit Homework.

Upload Files.

View Submission Status.

View Teacher Feedback.

View Marks where applicable.

Homework submission statuses:

PENDING.

SUBMITTED.

LATE.

REVIEWED.

Students cannot edit submissions after the configured deadline unless the Teacher allows resubmission.

E. Study Planner

Route: /student/study-planner

Students must be able to:

Create Study Tasks.

Set Task Titles.

Select Subjects.

Set Study Dates.

Set Start and End Times.

Add Study Notes.

Mark Tasks as Completed.

Edit or Delete Personal Study Tasks.

Display:

Today's Study Plan.

Upcoming Study Tasks.

Completed Tasks.

Weekly Study Overview.

Students can only manage their own Study Planner.

F. Examination & Results

Route: /student/results

Display:

Examination Name.

Subject Name.

Total Marks.

Obtained Marks.

Grade.

GPA or equivalent grading information.

Teacher Remarks.

Result Publication Date.

Students can view only their own results.

G. Examination Schedule

Route: /student/examinations

Display:

Examination Name.

Subject.

Examination Date.

Start Time.

End Time.

Room Information.

Examination Instructions.

H. My Activities

Route: /student/activities

Students must be able to:

View Available Extracurricular Activities.

View Sports Events.

View Cultural Programs.

View Event Details.

Apply for Participation.

View Participation Status.

View Previous Activities.

I. Student Profile

Route: /student/profile

Students can:

View Profile Information.

Update Allowed Personal Information.

Update Profile Image.

View Class and Section.

View Student ID.

Update Password through secure authentication procedures.

Students cannot change their Class, Section, Student ID, or Role themselves.

5.4 Parent/Guardian Dashboard

Route: /parent/dashboard

The Parent dashboard allows Parents to monitor their children's academic activities.

Critical Security Requirement: Parents must only access their own linked children's information.

A. Dashboard Overview

Display:

Total Linked Children.

Children's Attendance Summary.

Pending Homework.

Upcoming Examinations.

Latest Results.

Pending Leave Applications.

If multiple Students are linked to one Parent, provide a Student Selector.

All displayed information must update according to the selected Child.

B. Child Academic Information

Route: /parent/children

Display linked Students:

Student Name.

Student ID.

Class.

Section.

Roll Number.

Profile Image.

Parents can select a Child to view detailed information.

C. Child's Daily Diary

Route: /parent/diary

Parents must be able to:

View Daily Diary Entries.

Filter by Date.

View Subject-Wise Lessons.

View Homework Instructions.

View Teacher Notes.

Parents can only access their linked children's diaries.

D. Child's Attendance

Route: /parent/attendance

Display:

Daily Attendance.

Monthly Attendance.

Present Days.

Absent Days.

Late Days.

Leave Days.

Attendance Percentage.

Parents must only access their linked children's attendance.

E. Leave Application

Route: /parent/leave-applications

Parents must be able to submit leave applications on behalf of their linked children.

Collect:

Select Child.

Leave Start Date.

Leave End Date.

Leave Type.

Reason.

Supporting Document (optional).

Requirements:

Validate leave dates.

Prevent invalid date ranges.

Save the application.

Display application status.

Allow cancellation before approval, according to school policy.

Notify the appropriate Teacher or Admin.

Leave statuses:

PENDING.

APPROVED.

REJECTED.

CANCELLED.

Parents cannot approve their own applications.

F. Homework Monitoring

Route: /parent/homework

Display:

Assigned Homework.

Submission Deadline.

Submission Status.

Student Submission Information.

Teacher Feedback.

Obtained Marks where available.

Parents can monitor homework but cannot submit or modify a Student's work unless explicitly allowed by school policy.

G. Examination & Results

Route: /parent/results

Display:

Examination Results.

Subject-Wise Marks.

Grades.

GPA.

Teacher Remarks.

Academic Progress.

Parents can only view their linked children's results.

H. Parent Notifications

Route: /parent/notifications

Display notifications for:

New Diary Entries.

Student Absence.

Homework Assignments.

Homework Deadlines.

Examination Schedules.

Published Results.

Leave Application Updates.

School Announcements.

Extracurricular Activities.

I. Parent Profile

Route: /parent/profile

Parents can:

View Profile.

Update Allowed Personal Information.

Update Phone Number.

Update Profile Image.

View Linked Children.

Parent-Student relationships must only be changed through authorized administrative procedures.

5.5 Activity Coordinator Dashboard

Route: /coordinator/dashboard

The Activity Coordinator manages non-academic activities and student participation.

A. Dashboard Overview

Display:

Total Activities.

Upcoming Activities.

Completed Activities.

Total Participants.

Pending Participation Applications.

Active Events.

Also display:

Upcoming Events.

Recent Activities.

Participation Statistics.

Activity Category Distribution.

B. Manage Activities

Route: /coordinator/activities

Coordinator must be able to perform CRUD operations.

Create

Collect:

Activity Title.

Activity Category.

Description.

Cover Image.

Start Date.

End Date.

Registration Deadline.

Venue.

Maximum Participants.

Eligible Classes.

Activity Instructions.

Activity Status.

Read

View All Activities.

Search Activities.

Filter by Category.

Filter by Date.

View Activity Details.

View Participants.

Update

Update Activity Information.

Change Registration Deadline.

Update Venue.

Update Participant Limit.

Change Activity Status.

Delete

Delete unused Activities.

Protect Activities with existing participation records from accidental deletion.

C. Activity Categories

Route: /coordinator/categories

Manage categories such as:

Sports.

Cultural Programs.

Debate.

Science Fair.

Art Competition.

Music.

Educational Tours.

Other School Events.

Requirements:

Create Categories.

Update Categories.

View Categories.

Activate or deactivate Categories.

D. Student Participation

Route: /coordinator/participants

Coordinator must be able to:

View Participation Applications.

Search Students.

Filter by Activity.

Approve Participation.

Reject Participation.

View Participant Details.

Record Attendance.

Add Performance Remarks.

Record Awards or Achievements.

Participation statuses:

PENDING.

APPROVED.

REJECTED.

COMPLETED.

E. Event Management

Route: /coordinator/events

Coordinator must be able to:

Create Events.

Schedule Events.

Update Event Details.

Upload Event Images.

Publish Event Announcements.

View Event Participants.

Mark Events as Completed.

F. Activity Reports

Route: /coordinator/reports

Display:

Total Activities.

Activity-Wise Participation.

Class-Wise Participation.

Event Attendance.

Student Achievements.

Coordinator can only access activity-related information permitted by Admin.

6. AI Integration (Mandatory)

Implement TWO powerful AI Agents using Google Gemini API or another suitable AI service.

These AI Agents must provide actual useful functionality instead of operating as simple question-answer chatbots.

Both AI Agents must use secure backend APIs, controlled tools, role-based permissions, and real application context.

6.1 AI Agent 1: Academic Intelligence Agent

Purpose:

An AI-powered personal academic assistant that helps Students learn better and assists Teachers and Parents with academic information.

A. AI Learning Assistant

Create an intelligent AI Tutor.

The AI Agent should be able to:

Explain difficult academic topics.

Explain subjects in simple language.

Answer educational questions.

Provide step-by-step learning guidance.

Generate practice questions.

Generate quizzes.

Explain incorrect answers.

Suggest additional learning resources.

Provide subject-wise learning assistance.

Support multiple conversations.

B. Personalized Study Planner

The AI Agent should be able to:

Generate personalized study plans.

Suggest daily study activities.

Organize upcoming examination preparation.

Help Students prioritize Homework.

Suggest revision schedules.

Generate weekly study plans.

Adjust suggestions based on Student progress.

The Agent should use actual academic information where authorized.

C. Homework Assistance

The AI Agent should be able to:

Explain Homework instructions.

Break complicated assignments into smaller tasks.

Provide learning hints.

Explain relevant concepts.

Generate similar practice questions.

Help Students understand their mistakes.

Important:

The AI must encourage learning and understanding instead of simply completing every assignment on behalf of the Student.

D. Academic Performance Analysis

The AI Agent should be able to:

Analyze available examination results.

Identify subject-wise performance trends.

Identify areas where additional study may help.

Compare performance across available examination records.

Generate academic progress summaries.

Suggest suitable learning activities.

The Agent must only use academic records that the logged-in user is authorized to access.

E. Parent Academic Assistant

The AI Agent should help Parents understand:

Child's Academic Progress.

Attendance Summary.

Homework Completion.

Examination Performance.

Upcoming Academic Activities.

It must never reveal information about unrelated Students.

F. Teacher Academic Assistant

The AI Agent should help Teachers:

Generate Lesson Plan Drafts.

Generate Quiz Questions.

Generate Practice Questions.

Prepare Homework Drafts.

Generate Subject-Wise Learning Activities.

Summarize Academic Performance.

Prepare Class Progress Reports.

Teachers must review and approve generated academic content before publishing it.

G. Academic AI Backend Requirements

Configure the AI API on the Express backend.

Create dedicated AI API endpoints.

Keep API keys in environment variables.

Implement secure AI session handling.

Implement role-based AI permissions.

Implement conversation history.

Handle API errors.

Handle rate limits.

Handle loading and response states.

Prevent unauthorized database access.

Do not expose private Student records in public AI responses.

H. Academic AI Frontend Requirements

Create an interactive AI chat interface.

Include:

Chat Window.

User Messages.

AI Responses.

Message Input.

Send Button.

Loading Indicator.

Conversation History.

New Conversation.

Clear Conversation.

Error Messages.

6.2 AI Agent 2: School Operations Intelligence Agent

Purpose:

An intelligent administrative and school operations assistant that helps Admin, Teachers, and Activity Coordinators perform authorized tasks through natural language.

This Agent should support multi-step workflows and controlled tool execution.

A. Natural Language School Management

Admin should be able to ask questions such as:

How many Students are currently enrolled?

Show today's attendance summary.

Which Classes have the highest absence rates?

How many Teachers are currently active?

Show pending leave applications.

Generate a monthly school performance report.

Show upcoming examinations.

Summarize extracurricular activities.

The AI Agent should retrieve actual information from the database.

It must not invent statistics or records.

B. Student Information Assistant

The Agent should be able to:

Search Students by authorized identifiers.

Find Student Class Information.

Find Section Information.

Retrieve permitted academic summaries.

Generate Student Information Reports.

Summarize attendance information.

C. Attendance Intelligence

The Agent should be able to:

Generate daily attendance summaries.

Generate monthly attendance reports.

Identify attendance trends.

Identify Classes with unusual absence patterns.

Summarize Student attendance records.

Generate Class-Wise Attendance Reports.

D. Leave Management Assistant

The Agent should be able to:

Find pending leave applications.

Summarize leave requests.

Show leave application details.

Prepare leave application reports.

Draft responses for leave applications.

Important:

The AI must not approve or reject leave applications without explicit authorization and the required human confirmation.

E. Homework and Examination Management

The Agent should be able to:

Find pending Homework.

Summarize Homework submissions.

Generate examination schedules as drafts.

Prepare examination question drafts.

Summarize examination results.

Generate Class-Wise Performance Reports.

F. Activity Management Assistant

The Agent should help Activity Coordinators:

Find upcoming activities.

Summarize participation records.

Generate event reports.

Prepare activity announcements.

Summarize student participation.

Draft event schedules.

G. Advanced AI Tool Calling

The AI Agent must be able to use controlled backend tools.

Examples:

getSchoolStatistics

searchStudents

getAttendanceSummary

getPendingLeaveApplications

getHomeworkSummary

getExaminationResults

getUpcomingEvents

generateSchoolReport

createAnnouncementDraft

createActivityDraft

Additional tools can be implemented where necessary.

H. Multi-Step Workflow Execution

Example:

Admin asks:

"Generate a monthly school attendance report and prepare a summary of Classes with the highest absenteeism."

Expected Workflow:

AI understands the request.

AI identifies the required tools.

Backend verifies Admin permissions.

AI retrieves attendance records.

Backend calculates attendance statistics.

AI analyzes the results.

AI prepares a monthly report.

AI displays the report to Admin.

For actions that modify records:

Display the proposed action.

Show relevant information.

Ask for confirmation.

Verify permissions again.

Execute the authorized action.

Return the actual result.

I. AI Agent Security

AI must not bypass RBAC.

AI must not access unauthorized collections.

AI must not expose private information.

AI must not change user roles.

AI must not delete important academic records without explicit authorization.

AI must not publish announcements without required permission.

AI must not modify official results without Teacher/Admin authorization.

AI must not invent school records or statistics.

All important AI actions must be logged.

J. AI Agent Interface

Create a modern AI assistant interface.

Include:

AI Chat Window.

Role-Based Available Tools.

Conversation History.

Suggested Prompts.

Loading State.

Tool Execution Status.

Action Confirmation.

Error Handling.

Generated Report Preview.

7. Academic Management & Learning Workflow

This section ensures that the Admin, Teacher, Student, and Parent dashboards work together correctly.

7.1 Student Enrollment Workflow

Step 1: Admin creates Student account.

Step 2: Admin assigns:

Student ID.

Class.

Section.

Roll Number.

Academic Session.

Step 3: Admin links Parent/Guardian.

Step 4: Student receives login credentials or completes the authorized account activation process.

Step 5: Student can access their dashboard.

Step 6: Parent can access the linked Student's information.

7.2 Daily Diary Workflow

Step 1: Teacher logs in.

Step 2: Teacher selects assigned Class and Subject.

Step 3: Teacher creates Daily Diary Entry.

Step 4: Teacher adds:

Lesson Topic.

Class Activities.

Topics Covered.

Instructions.

Homework Information.

Step 5: Teacher publishes the Diary.

Step 6: Student can view the Diary.

Step 7: Parent can view the linked Child's Diary.

Step 8: The Academic Intelligence Agent can use the permitted Diary information to provide learning assistance.

7.3 Attendance Workflow

Step 1: Teacher selects Class and Section.

Step 2: System displays Students.

Step 3: Teacher marks Attendance.

Step 4: Teacher submits Attendance.

Step 5: Backend validates the records.

Step 6: Attendance is stored in MongoDB.

Step 7: Student can view personal Attendance.

Step 8: Parent can view linked Child's Attendance.

Step 9: Notification can be generated for absence according to school settings.

7.4 Leave Application Workflow

Step 1: Parent logs in.

Step 2: Parent selects their Child.

Step 3: Parent submits Leave Application.

Step 4: Backend verifies Parent-Student relationship.

Step 5: Application is saved with PENDING status.

Step 6: Authorized Teacher/Admin receives a notification.

Step 7: Authorized reviewer approves or rejects the application.

Step 8: Application status is updated.

Step 9: Parent and Student receive notifications.

7.5 Homework Workflow

Step 1: Teacher creates Homework.

Step 2: Teacher selects Class, Section, and Subject.

Step 3: Teacher sets Submission Deadline.

Step 4: Students receive Homework Notifications.

Step 5: Students view Homework.

Step 6: Students submit their work.

Step 7: Teacher reviews submissions.

Step 8: Teacher provides Feedback and Marks.

Step 9: Student and Parent can view the updated status.

7.6 Examination and Result Workflow

Step 1: Admin or authorized Teacher creates Examination.

Step 2: Examination details are published.

Step 3: Students and Parents can view Examination Schedule.

Step 4: Teacher enters Subject-Wise Marks.

Step 5: Backend validates Marks.

Step 6: Authorized Teacher/Admin reviews results.

Step 7: Results are published.

Step 8: Students can view their own Results.

Step 9: Parents can view their linked children's Results.

7.7 Extracurricular Activity Workflow

Step 1: Activity Coordinator creates an Activity.

Step 2: Coordinator publishes the Activity.

Step 3: Eligible Students view the Activity.

Step 4: Students apply for Participation.

Step 5: Coordinator reviews applications.

Step 6: Coordinator approves or rejects applications.

Step 7: Coordinator records Participation and Attendance.

Step 8: Coordinator records Achievements.

Step 9: Students and Parents can view authorized activity information.

8. Database Requirements

Use MongoDB for application data storage.

Recommended collections:

users

students

teachers

parents

classes

sections

subjects

academicSessions

timetables

diaryEntries

attendance

leaveApplications

homework

homeworkSubmissions

examinations

examinationResults

studyPlans

activities

activityCategories

activityParticipants

announcements

notifications

aiConversations

aiMessages

aiActionLogs

Database Rules

Use proper document references.

Validate required fields.

Create necessary indexes.

Prevent duplicate records where required.

Maintain timestamps.

Maintain audit logs for important operations.

Preserve historical academic records.

Protect sensitive Student information.

Ensure Parent-Student relationship validation.

9. Additional Requirements

9.1 Loading States

Implement appropriate loading states for:

Initial Application Loading.

Dashboard Data Loading.

Table Data Loading.

Form Submission.

Homework Upload.

Image Upload.

Result Publication.

AI Responses.

AI Tool Execution.

Report Generation.

Use Skeleton Loaders or suitable Loading Animations.

9.2 Error Pages

Create:

Custom 404 Page.

Custom 500 Error Page.

Unauthorized Access Page.

Access Denied Page.

Display clear and user-friendly error messages.

9.3 In-App Notifications

Implement basic in-app notifications.

Examples:

New Homework.

New Daily Diary.

Student Absence.

Leave Application Submitted.

Leave Approved.

Leave Rejected.

Examination Published.

Result Published.

New Announcement.

Activity Created.

Participation Approved.

Participation Rejected.

Store notifications in MongoDB and associate each notification with the correct user.

Real-time WebSocket notifications are optional.

9.4 Image and File Upload

Use Cloudinary or another suitable storage service.

Support uploads for:

User Profile Images.

Student Documents.

Diary Attachments.

Homework Attachments.

Homework Submissions.

Activity Images.

Event Images.

Examination Resources.

Validate file types and sizes.

9.5 Form Validation

Use proper frontend and backend validation for:

Registration.

Login.

Student Creation.

Teacher Creation.

Class Management.

Section Management.

Subject Management.

Attendance.

Leave Applications.

Homework.

Homework Submissions.

Examination.

Examination Results.

Activities.

AI Tool Actions.

Use React Hook Form and Zod where appropriate.

9.6 Responsive Design

All pages must work properly on:

Mobile.

Tablet.

Desktop.

Avoid horizontal scrolling and broken layouts.

10. Challenge Requirements

Challenge 1: Advanced Search, Sorting, Filtering and Pagination

Implement advanced search functionality for relevant Admin, Teacher, and Activity Coordinator pages.

Examples:

Search Students.

Search Teachers.

Search Classes.

Filter Attendance.

Filter Homework.

Search Examination Records.

Filter Activities.

Filter Leave Applications.

Challenge 2: Advanced Authentication and Resource Ownership

Implement secure authentication and authorization.

Requirements:

Verify authentication on backend.

Implement role-based middleware.

Implement resource ownership validation.

Verify Parent-Student relationships.

Verify Teacher-Class assignments.

Prevent unauthorized record access.

Protect private API endpoints.

Challenge 3: Advanced MongoDB Aggregation

Implement MongoDB aggregation pipelines for dashboard statistics.

Requirements:

Class-Wise Student Distribution.

Monthly Attendance Statistics.

Student Attendance Percentage.

Subject-Wise Academic Performance.

Monthly Examination Performance.

Homework Completion Statistics.

Leave Application Distribution.

Activity Participation Statistics.

Teacher Activity Statistics.

All statistics must be generated from actual database records.

Challenge 4: Advanced AI Agent Architecture

Implement two separate AI Agents with controlled tools.

Requirements:

Separate Agent Instructions.

Role-Based Tool Access.

Context-Aware Responses.

Multi-Step Tool Execution.

Database-Connected Operations.

AI Conversation History.

Action Confirmation.

Tool Execution Logs.

Error Handling.

Secure Backend Integration.

Challenge 5: Advanced Parent-Student Resource Ownership

Implement strict Parent-Student relationship validation.

Requirements:

Parent can access only linked Students.

Parent can access multiple linked Children.

Student can access only personal records.

Backend must verify ownership for every protected request.

Prevent unauthorized access through manually changed URLs or API parameters.

Challenge 6: AI Report Generation

Implement AI-assisted report generation.

Requirements:

Attendance Reports.

Academic Progress Reports.

Class Performance Reports.

Homework Reports.

Activity Participation Reports.

Monthly School Reports.

Reports must be generated from verified database information.

AI can summarize and explain the results, but numerical calculations must come from backend data.

11. Tech Stack

Frontend

Next.js (App Router).

TypeScript.

Tailwind CSS.

ShadCN UI / HeroUI.

Framer Motion / Motion.

Recharts.

Lucide React.

Authentication and Authorization

Better Auth.

MongoDB Adapter.

Role-Based Access Control.

Secure Session/JWT Integration.

Backend

Node.js.

Express.js.

TypeScript.

MongoDB.

Mongoose.

AI Integration

Google Gemini API or another suitable AI API.

AI Tool Calling / Function Calling.

Separate Academic Intelligence Agent.

Separate School Operations Intelligence Agent.

Context-Aware AI Responses.

File Storage

Cloudinary.

Form and Validation

React Hook Form.

Zod.

Additional Tools

Git.

GitHub.

Vercel.

Suitable Backend Hosting Provider.

12. UI Design Requirements

12.1 General UI Requirements

Create a unique, modern, professional, and educational-themed website.

Requirements:

Consistent heading fonts.

Consistent color palette.

Professional typography.

Balanced paragraph spacing.

Readable font sizes.

Consistent button styles.

Proper spacing and alignment.

Uniform card sizes.

Suitable icons and illustrations.

Subtle animations.

Professional empty states.

Consistent form designs.

12.2 Dashboard UI Requirements

Each role must have an appropriate dashboard layout.

Include:

Responsive Sidebar.

Dashboard Header.

User Profile Section.

Notification Interface.

Summary Cards.

Charts and Graphs.

Tables with Pagination.

Search and Filter Controls.

Confirmation Dialogs.

Loading Skeletons.

12.3 AI Interface Design

Both AI Agents should have professional interfaces.

Requirements:

Modern Chat Interface.

Message Bubbles.

Conversation History.

Suggested Prompts.

Tool Execution Indicators.

AI Loading Animations.

Generated Report Preview.

Action Confirmation Dialog.

Clear Error Messages.

The two AI Agents must have distinguishable identities and interfaces while maintaining a consistent design system.

13. Important Business Rules and Security Requirements

The platform must support exactly five user roles.

Only Admin can manage core school structures.

Teachers can only manage assigned classes and subjects.

Students can only access their own academic information.

Parents can only access their linked children's information.

Activity Coordinators can only manage authorized extracurricular activities.

Users cannot change their own roles.

Official examination results must not be modified without authorization.

Attendance records must be protected against unauthorized modification.

Parent-Student relationships must be verified on the backend.

AI Agents must follow the same role-based permissions as normal users.

AI must not invent database records or school statistics.

Sensitive operations must require appropriate confirmation.

Important administrative changes must be recorded in audit logs.

Deactivated users must not access protected dashboard features.

14. Final Submission Requirements

Must submit:

Live Frontend URL.

Live Backend URL.

GitHub Repository URL.

Admin Demo Credentials.

Teacher Demo Credentials.

Student Demo Credentials.

Parent Demo Credentials.

Activity Coordinator Demo Credentials.

AI Agent 1 Working Demonstration.

AI Agent 2 Working Demonstration.

All demo accounts must contain suitable sample data for testing.

15. Final Project Completion Checklist

Before final submission, verify the following:

Authentication

All five roles can log in.

Role-based redirection works.

Protected routes work.

Backend authorization works.

Admin

Student Management works.

Teacher Management works.

Parent Management works.

Class and Section Management works.

Subject Management works.

Timetable Management works.

Announcements work.

Teacher

Assigned Classes work.

Daily Diary works.

Attendance works.

Homework works.

Examination and Marks Management work.

Student

Digital Diary works.

Attendance History works.

Homework Submission works.

Study Planner works.

Examination Schedule works.

Results work.

Activities work.

Parent

Multiple Child Selection works.

Child Diary works.

Child Attendance works.

Leave Application works.

Homework Monitoring works.

Examination Results work.

Activity Coordinator

Activity Management works.

Event Management works.

Participation Management works.

Activity Reports work.

AI Agents

Academic Intelligence Agent works.

School Operations Intelligence Agent works.

AI Tool Calling works.

Database Integration works.

Role-Based AI Permissions work.

AI Action Confirmation works.

AI Conversation History works.

Final Quality

Responsive Design works.

Loading States work.

Error Pages work.

Notifications work.

File Upload works.

Search and Filtering work.

Security Validation works.

Deployment works.

Final Project Goal

The final application should be a complete, modern, AI-powered School Management and Digital Diary Platform.

It should connect Admin, Teachers, Students, Parents, and Activity Coordinators through one centralized system.

The two AI Agents should provide intelligent academic assistance and administrative automation while respecting user permissions and school policies.

The goal is to build a practical, scalable, secure, and professional educational technology platform rather than a basic CRUD-based school management project.