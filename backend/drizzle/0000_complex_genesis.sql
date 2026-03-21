CREATE TABLE `assignments` (
	`id` varchar(191) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`due_date` varchar(40),
	`course_id` varchar(191) NOT NULL,
	`teacher_id` varchar(191) NOT NULL,
	`created_at` varchar(40) NOT NULL,
	CONSTRAINT `assignments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `attendance` (
	`id` varchar(191) NOT NULL,
	`student_id` varchar(191) NOT NULL,
	`date` varchar(10) NOT NULL,
	`status` varchar(32) NOT NULL,
	`marked_at` varchar(40) NOT NULL,
	CONSTRAINT `attendance_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `course_enrollments` (
	`id` varchar(191) NOT NULL,
	`course_id` varchar(191) NOT NULL,
	`student_id` varchar(191) NOT NULL,
	`enrolled_at` varchar(40) NOT NULL,
	CONSTRAINT `course_enrollments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` varchar(191) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`teacher_id` varchar(191) NOT NULL,
	`created_at` varchar(40) NOT NULL,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `materials` (
	`id` varchar(191) NOT NULL,
	`title` varchar(255) NOT NULL,
	`type` varchar(32) NOT NULL,
	`url` text NOT NULL,
	`course_id` varchar(191),
	`created_by` varchar(191) NOT NULL,
	`created_at` varchar(40) NOT NULL,
	CONSTRAINT `materials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notices` (
	`id` varchar(191) NOT NULL,
	`title` varchar(255) NOT NULL,
	`body` text NOT NULL,
	`created_by` varchar(191) NOT NULL,
	`created_at` varchar(40) NOT NULL,
	CONSTRAINT `notices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `submissions` (
	`id` varchar(191) NOT NULL,
	`assignment_id` varchar(191) NOT NULL,
	`student_id` varchar(191) NOT NULL,
	`content` text,
	`file_url` text,
	`file_name` varchar(255),
	`grade` decimal(5,2),
	`feedback` text,
	`submitted_at` varchar(40) NOT NULL,
	`graded_at` varchar(40),
	CONSTRAINT `submissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` varchar(191) NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`role` varchar(32) NOT NULL,
	`active` boolean NOT NULL DEFAULT true,
	`created_at` varchar(40) NOT NULL,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
