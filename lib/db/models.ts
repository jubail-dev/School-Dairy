import 'server-only';

import { InferSchemaType, Model, Schema, Types, model, models } from 'mongoose';

const objectId = () => ({ type: Schema.Types.ObjectId, required: true });
const optionalObjectId = () => ({ type: Schema.Types.ObjectId });
const timestamps = { timestamps: true } as const;

export const ROLE_VALUES = ['ADMIN', 'TEACHER', 'STUDENT', 'PARENT', 'ACTIVITY_COORDINATOR'] as const;
export const ACCOUNT_STATUS_VALUES = ['ACTIVE', 'INACTIVE', 'SUSPENDED'] as const;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  authUserId: { type: String, trim: true, immutable: true, sparse: true, unique: true, index: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true, index: true },
  emailVerified: { type: Boolean, default: false },
  image: { type: String, trim: true },
  phone: { type: String, trim: true, maxlength: 30 },
  role: { type: String, enum: ROLE_VALUES, required: true, index: true },
  status: { type: String, enum: ACCOUNT_STATUS_VALUES, default: 'ACTIVE', index: true },
}, timestamps);

const schoolClassSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
  description: { type: String, trim: true, maxlength: 500 },
  isActive: { type: Boolean, default: true, index: true },
}, timestamps);
schoolClassSchema.index({ code: 1 }, { unique: true });

const academicSessionSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isCurrent: { type: Boolean, default: false, index: true },
  isActive: { type: Boolean, default: true, index: true },
}, timestamps);
academicSessionSchema.index({ name: 1 }, { unique: true });
academicSessionSchema.index({ isCurrent: 1 }, { unique: true, partialFilterExpression: { isCurrent: true } });

const sectionSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 40 },
  class: { ...objectId(), ref: 'SchoolClass' },
  classTeacher: { ...optionalObjectId(), ref: 'Teacher' },
  capacity: { type: Number, required: true, min: 1, max: 1000 },
  isActive: { type: Boolean, default: true, index: true },
}, timestamps);
sectionSchema.index({ class: 1, name: 1 }, { unique: true });

const studentSchema = new Schema({
  user: { ...objectId(), ref: 'User', unique: true },
  studentId: { type: String, required: true, trim: true, uppercase: true },
  dateOfBirth: { type: Date },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...objectId(), ref: 'Section', index: true },
  rollNumber: { type: Number, min: 1 },
  admissionDate: { type: Date },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  documents: [{ type: String, trim: true }],
}, timestamps);
studentSchema.index({ studentId: 1 }, { unique: true });
studentSchema.index({ class: 1, section: 1, rollNumber: 1 }, { unique: true, sparse: true });

const teacherSchema = new Schema({
  user: { ...objectId(), ref: 'User', unique: true },
  qualification: { type: String, trim: true, maxlength: 200 },
  designation: { type: String, trim: true, maxlength: 120 },
  assignedClasses: [{ type: Schema.Types.ObjectId, ref: 'SchoolClass' }],
  assignedSections: [{ type: Schema.Types.ObjectId, ref: 'Section' }],
  assignedSubjects: [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
}, timestamps);

const parentSchema = new Schema({
  user: { ...objectId(), ref: 'User', unique: true },
  children: [{ type: Schema.Types.ObjectId, ref: 'Student' }],
  relationship: { type: String, trim: true, maxlength: 80 },
  isVerified: { type: Boolean, default: false, index: true },
}, timestamps);

const subjectSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  code: { type: String, required: true, trim: true, uppercase: true, maxlength: 30 },
  description: { type: String, trim: true, maxlength: 500 },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  teachers: [{ type: Schema.Types.ObjectId, ref: 'Teacher' }],
  isActive: { type: Boolean, default: true, index: true },
}, timestamps);
subjectSchema.index({ class: 1, code: 1 }, { unique: true });

const timetableSchema = new Schema({
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...objectId(), ref: 'Section', index: true },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
  period: { type: Number, required: true, min: 1 },
  subject: { ...objectId(), ref: 'Subject' },
  teacher: { ...objectId(), ref: 'Teacher' },
  startTime: { type: String, required: true, match: /^([01]\\d|2[0-3]):[0-5]\\d$/ },
  endTime: { type: String, required: true, match: /^([01]\\d|2[0-3]):[0-5]\\d$/ },
  room: { type: String, trim: true, maxlength: 80 },
  isBreak: { type: Boolean, default: false },
}, timestamps);
timetableSchema.index({ class: 1, section: 1, academicSession: 1, dayOfWeek: 1, period: 1 }, { unique: true });
timetableSchema.index({ teacher: 1, academicSession: 1, dayOfWeek: 1, period: 1 }, { unique: true, sparse: true });

const diaryEntrySchema = new Schema({
  teacher: { ...objectId(), ref: 'Teacher', index: true },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...objectId(), ref: 'Section', index: true },
  subject: { ...objectId(), ref: 'Subject', index: true },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  diaryDate: { type: Date, required: true, index: true },
  lessonTopic: { type: String, required: true, trim: true, maxlength: 200 },
  classActivities: { type: String, trim: true, maxlength: 3000 },
  topicsCovered: { type: String, trim: true, maxlength: 3000 },
  instructions: { type: String, trim: true, maxlength: 3000 },
  nextClassPreparation: { type: String, trim: true, maxlength: 3000 },
  homeworkInformation: { type: String, trim: true, maxlength: 3000 },
  additionalNotes: { type: String, trim: true, maxlength: 3000 },
  attachments: [{ type: String, trim: true }],
  isPublished: { type: Boolean, default: false, index: true },
}, timestamps);
diaryEntrySchema.index({ class: 1, section: 1, subject: 1, academicSession: 1, diaryDate: 1 }, { unique: true });

const attendanceSchema = new Schema({
  student: { ...objectId(), ref: 'Student', index: true },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...objectId(), ref: 'Section', index: true },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  attendanceDate: { type: Date, required: true, index: true },
  status: { type: String, enum: ['PRESENT', 'ABSENT', 'LATE', 'LEAVE'], required: true },
  markedBy: { ...objectId(), ref: 'Teacher' },
  updatedBy: { ...optionalObjectId(), ref: 'User' },
  audit: [{ user: { type: Schema.Types.ObjectId, ref: 'User' }, status: String, changedAt: { type: Date, default: Date.now } }],
}, timestamps);
attendanceSchema.index({ student: 1, attendanceDate: 1, academicSession: 1 }, { unique: true });

const leaveApplicationSchema = new Schema({
  student: { ...objectId(), ref: 'Student', index: true },
  parent: { ...objectId(), ref: 'Parent', index: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  leaveType: { type: String, required: true, trim: true, maxlength: 80 },
  reason: { type: String, required: true, trim: true, maxlength: 2000 },
  supportingDocument: { type: String, trim: true },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'], default: 'PENDING', index: true },
  reviewedBy: { ...optionalObjectId(), ref: 'User' },
  reviewerRemarks: { type: String, trim: true, maxlength: 2000 },
}, timestamps);
leaveApplicationSchema.index({ student: 1, startDate: 1, endDate: 1 });

const homeworkSchema = new Schema({
  teacher: { ...objectId(), ref: 'Teacher', index: true },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...objectId(), ref: 'Section', index: true },
  subject: { ...objectId(), ref: 'Subject', index: true },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  title: { type: String, required: true, trim: true, maxlength: 200 },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  assignedDate: { type: Date, required: true },
  submissionDeadline: { type: Date, required: true, index: true },
  attachment: { type: String, trim: true },
  totalMarks: { type: Number, min: 0 },
  status: { type: String, enum: ['DRAFT', 'PUBLISHED', 'CLOSED'], default: 'DRAFT', index: true },
}, timestamps);

const homeworkSubmissionSchema = new Schema({
  homework: { ...objectId(), ref: 'Homework', index: true },
  student: { ...objectId(), ref: 'Student', index: true },
  submittedAt: { type: Date },
  fileUrl: { type: String, trim: true },
  status: { type: String, enum: ['PENDING', 'SUBMITTED', 'LATE', 'REVIEWED'], default: 'PENDING', index: true },
  feedback: { type: String, trim: true, maxlength: 3000 },
  marks: { type: Number, min: 0 },
  reviewedBy: { ...optionalObjectId(), ref: 'Teacher' },
}, timestamps);
homeworkSubmissionSchema.index({ homework: 1, student: 1 }, { unique: true });

const examinationSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 150 },
  class: { ...objectId(), ref: 'SchoolClass', index: true },
  section: { ...optionalObjectId(), ref: 'Section', index: true },
  academicSession: { ...objectId(), ref: 'AcademicSession', index: true },
  subject: { ...objectId(), ref: 'Subject', index: true },
  examinationDate: { type: Date, required: true, index: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  room: { type: String, trim: true, maxlength: 80 },
  instructions: { type: String, trim: true, maxlength: 3000 },
  status: { type: String, enum: ['DRAFT', 'PUBLISHED', 'COMPLETED'], default: 'DRAFT', index: true },
}, timestamps);

const examinationResultSchema = new Schema({
  examination: { ...objectId(), ref: 'Examination', index: true },
  student: { ...objectId(), ref: 'Student', index: true },
  totalMarks: { type: Number, required: true, min: 0 },
  obtainedMarks: { type: Number, required: true, min: 0 },
  grade: { type: String, trim: true, maxlength: 20 },
  gpa: { type: Number, min: 0 },
  teacherRemarks: { type: String, trim: true, maxlength: 2000 },
  publishedAt: { type: Date },
  publishedBy: { ...optionalObjectId(), ref: 'User' },
}, timestamps);
examinationResultSchema.index({ examination: 1, student: 1 }, { unique: true });

const studyPlanSchema = new Schema({
  student: { ...objectId(), ref: 'Student', index: true },
  subject: { ...optionalObjectId(), ref: 'Subject' },
  title: { type: String, required: true, trim: true, maxlength: 200 },
  studyDate: { type: Date, required: true, index: true },
  startTime: { type: String },
  endTime: { type: String },
  notes: { type: String, trim: true, maxlength: 3000 },
  isCompleted: { type: Boolean, default: false, index: true },
}, timestamps);

const activityCategorySchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  isActive: { type: Boolean, default: true, index: true },
}, timestamps);
activityCategorySchema.index({ name: 1 }, { unique: true });

const activitySchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  category: { ...objectId(), ref: 'ActivityCategory', index: true },
  coordinator: { ...objectId(), ref: 'User', index: true },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  coverImage: { type: String, trim: true },
  startDate: { type: Date, required: true, index: true },
  endDate: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  venue: { type: String, required: true, trim: true, maxlength: 200 },
  maximumParticipants: { type: Number, min: 1 },
  eligibleClasses: [{ type: Schema.Types.ObjectId, ref: 'SchoolClass' }],
  instructions: { type: String, trim: true, maxlength: 3000 },
  status: { type: String, enum: ['DRAFT', 'PUBLISHED', 'COMPLETED', 'CANCELLED'], default: 'DRAFT', index: true },
}, timestamps);

const activityParticipantSchema = new Schema({
  activity: { ...objectId(), ref: 'Activity', index: true },
  student: { ...objectId(), ref: 'Student', index: true },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'], default: 'PENDING', index: true },
  attended: { type: Boolean },
  performanceRemarks: { type: String, trim: true, maxlength: 2000 },
  achievement: { type: String, trim: true, maxlength: 500 },
}, timestamps);
activityParticipantSchema.index({ activity: 1, student: 1 }, { unique: true });

const announcementSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  attachment: { type: String, trim: true },
  image: { type: String, trim: true },
  targetAudience: [{ type: String, enum: ['ALL', 'TEACHERS', 'STUDENTS', 'PARENTS', 'ACTIVITY_COORDINATORS', 'SELECTED_CLASSES'] }],
  targetClasses: [{ type: Schema.Types.ObjectId, ref: 'SchoolClass' }],
  publishedAt: { type: Date, required: true, index: true },
  expiresAt: { type: Date, index: true },
  createdBy: { ...objectId(), ref: 'User' },
}, timestamps);

const notificationSchema = new Schema({
  recipient: { ...objectId(), ref: 'User', index: true },
  type: { type: String, required: true, trim: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 1000 },
  resourceType: { type: String, trim: true },
  resourceId: { type: Schema.Types.ObjectId },
  isRead: { type: Boolean, default: false, index: true },
}, timestamps);
notificationSchema.index({ recipient: 1, createdAt: -1 });

const aiConversationSchema = new Schema({
  user: { ...objectId(), ref: 'User', index: true },
  agent: { type: String, enum: ['ACADEMIC_INTELLIGENCE', 'SCHOOL_OPERATIONS'], required: true, index: true },
  title: { type: String, trim: true, maxlength: 200 },
  isArchived: { type: Boolean, default: false, index: true },
}, timestamps);

const aiMessageSchema = new Schema({
  conversation: { ...objectId(), ref: 'AIConversation', index: true },
  role: { type: String, enum: ['USER', 'ASSISTANT', 'TOOL'], required: true },
  content: { type: String, required: true, maxlength: 20000 },
  toolName: { type: String, trim: true },
  toolPayload: { type: Schema.Types.Mixed },
}, timestamps);
aiMessageSchema.index({ conversation: 1, createdAt: 1 });

const aiActionLogSchema = new Schema({
  actor: { ...objectId(), ref: 'User', index: true },
  conversation: { ...optionalObjectId(), ref: 'AIConversation' },
  action: { type: String, required: true, trim: true, index: true },
  toolName: { type: String, trim: true },
  input: { type: Schema.Types.Mixed },
  output: { type: Schema.Types.Mixed },
  status: { type: String, enum: ['PROPOSED', 'CONFIRMED', 'COMPLETED', 'FAILED', 'CANCELLED'], required: true, index: true },
  confirmedAt: { type: Date },
}, timestamps);

type ModelDefinition<T> = Model<T>;
function getModel<T>(name: string, schema: Schema<T>): ModelDefinition<T> {
  return (models[name] as ModelDefinition<T> | undefined) ?? model<T>(name, schema);
}

export type User = InferSchemaType<typeof userSchema> & { _id: Types.ObjectId };
export type Student = InferSchemaType<typeof studentSchema> & { _id: Types.ObjectId };
export type Teacher = InferSchemaType<typeof teacherSchema> & { _id: Types.ObjectId };
export type Parent = InferSchemaType<typeof parentSchema> & { _id: Types.ObjectId };
export type SchoolClass = InferSchemaType<typeof schoolClassSchema> & { _id: Types.ObjectId };

export const UserModel = getModel('User', userSchema);
export const StudentModel = getModel('Student', studentSchema);
export const TeacherModel = getModel('Teacher', teacherSchema);
export const ParentModel = getModel('Parent', parentSchema);
export const SchoolClassModel = getModel('SchoolClass', schoolClassSchema);
export const SectionModel = getModel('Section', sectionSchema);
export const SubjectModel = getModel('Subject', subjectSchema);
export const AcademicSessionModel = getModel('AcademicSession', academicSessionSchema);
export const TimetableModel = getModel('Timetable', timetableSchema);
export const DiaryEntryModel = getModel('DiaryEntry', diaryEntrySchema);
export const AttendanceModel = getModel('Attendance', attendanceSchema);
export const LeaveApplicationModel = getModel('LeaveApplication', leaveApplicationSchema);
export const HomeworkModel = getModel('Homework', homeworkSchema);
export const HomeworkSubmissionModel = getModel('HomeworkSubmission', homeworkSubmissionSchema);
export const ExaminationModel = getModel('Examination', examinationSchema);
export const ExaminationResultModel = getModel('ExaminationResult', examinationResultSchema);
export const StudyPlanModel = getModel('StudyPlan', studyPlanSchema);
export const ActivityCategoryModel = getModel('ActivityCategory', activityCategorySchema);
export const ActivityModel = getModel('Activity', activitySchema);
export const ActivityParticipantModel = getModel('ActivityParticipant', activityParticipantSchema);
export const AnnouncementModel = getModel('Announcement', announcementSchema);
export const NotificationModel = getModel('Notification', notificationSchema);
export const AIConversationModel = getModel('AIConversation', aiConversationSchema);
export const AIMessageModel = getModel('AIMessage', aiMessageSchema);
export const AIActionLogModel = getModel('AIActionLog', aiActionLogSchema);
