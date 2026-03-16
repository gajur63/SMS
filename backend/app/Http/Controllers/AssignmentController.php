<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignmentController extends Controller
{
    /**
     * Get all assignments
     */
    public function index(Request $request)
    {
        $userId = auth()->id();
        // TODO: Fetch assignments from database based on user role and class enrollment

        return response()->json([
            'success' => true,
            'assignments' => [
                [
                    'id' => 1,
                    'title' => 'Calculus Assignment',
                    'course' => 'Mathematics 101',
                    'dueDate' => '2026-03-20',
                    'status' => 'pending',
                ],
            ],
        ]);
    }

    /**
     * Get assignment by ID
     */
    public function show($id)
    {
        // TODO: Fetch assignment details from database
        return response()->json([
            'success' => true,
            'assignment' => [
                'id' => $id,
                'title' => 'Calculus Assignment',
                'course' => 'Mathematics 101',
                'dueDate' => '2026-03-20',
                'description' => 'Solve problems 1-15 from Chapter 5',
                'instructions' => 'Detailed instructions here',
            ],
        ]);
    }

    /**
     * Create new assignment (Teacher only)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'course' => 'required|string',
            'description' => 'required|string',
            'instructions' => 'nullable|string',
            'dueDate' => 'required|date',
        ]);

        // TODO: Save assignment to database
        return response()->json([
            'success' => true,
            'message' => 'Assignment created successfully',
            'assignment' => $validated,
        ])->setStatusCode(201);
    }

    /**
     * Update assignment (Teacher only)
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'description' => 'sometimes|string',
            'dueDate' => 'sometimes|date',
        ]);

        // TODO: Update assignment in database
        return response()->json([
            'success' => true,
            'message' => 'Assignment updated successfully',
        ]);
    }

    /**
     * Delete assignment (Teacher only)
     */
    public function destroy($id)
    {
        // TODO: Delete assignment from database
        return response()->json([
            'success' => true,
            'message' => 'Assignment deleted successfully',
        ]);
    }

    /**
     * Submit assignment (Student)
     */
    public function submitAssignment(Request $request, $id)
    {
        $validated = $request->validate([
            'file' => 'required|file|max:10240',
            'notes' => 'nullable|string',
        ]);

        // TODO: Save file to storage and create submission record in database
        return response()->json([
            'success' => true,
            'message' => 'Assignment submitted successfully',
            'submission' => [
                'id' => 1,
                'assignmentId' => $id,
                'studentId' => auth()->id(),
                'submittedAt' => now(),
                'status' => 'submitted',
            ],
        ])->setStatusCode(201);
    }

    /**
     * Get submissions for assignment (Teacher)
     */
    public function getSubmissions($id)
    {
        // TODO: Fetch submissions from database

        return response()->json([
            'success' => true,
            'submissions' => [
                [
                    'id' => 1,
                    'student' => 'John Doe',
                    'submittedAt' => '2026-03-15',
                    'status' => 'pending',
                    'file' => 'submission_1.pdf',
                ],
            ],
        ]);
    }

    /**
     * Grade submission (Teacher)
     */
    public function gradeSubmission(Request $request, $submissionId)
    {
        $validated = $request->validate([
            'marks' => 'required|numeric|min:0|max:100',
            'feedback' => 'nullable|string',
        ]);

        // TODO: Update submission with grades and feedback

        return response()->json([
            'success' => true,
            'message' => 'Submission graded successfully',
        ]);
    }
}
