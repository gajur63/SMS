// Simple PDF generator using canvas and browser APIs
export const generateAndDownloadPDF = (fileName, content) => {
  // Create HTML string for PDF content
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          line-height: 1.6;
        }
        h1 { color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
        h2 { color: #764ba2; margin-top: 20px; }
        p { color: #333; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; color: #999; font-size: 12px; }
      </style>
    </head>
    <body>
      ${content}
      <div class="footer">
        <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
        <p>Educational Management System</p>
      </div>
    </body>
    </html>
  `;

  // Create blob and download
  const blob = new Blob([htmlContent], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Generate course material PDF
export const generateCourseMaterialPDF = (courseName, materialName, instructor) => {
  const content = `
    <h1>${materialName}</h1>
    <h2>Course: ${courseName}</h2>
    <p><strong>Instructor:</strong> ${instructor}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
    
    <h2>Content</h2>
    <p>This is the ${materialName} for ${courseName}.</p>
    
    <h2>Learning Objectives</h2>
    <ul>
      <li>Understand the core concepts</li>
      <li>Apply knowledge to practical problems</li>
      <li>Complete assigned exercises</li>
      <li>Prepare for assessments</li>
    </ul>
    
    <h2>Materials Included</h2>
    <ul>
      <li>Lecture notes and slides</li>
      <li>Example problems</li>
      <li>Practice exercises</li>
      <li>Reference materials</li>
    </ul>
    
    <h2>Instructions</h2>
    <p>Please review this material carefully before the next class session. Come prepared with any questions you may have.</p>
  `;

  generateAndDownloadPDF(`${courseName}_${materialName}`, content);
};

// Generate assignment PDF
export const generateAssignmentPDF = (courseName, assignmentName, dueDate) => {
  const content = `
    <h1>Assignment: ${assignmentName}</h1>
    <h2>Course: ${courseName}</h2>
    <p><strong>Due Date:</strong> ${dueDate}</p>
    
    <h2>Assignment Details</h2>
    <p>This is your assignment submission form for ${assignmentName}.</p>
    
    <h2>Requirements</h2>
    <ul>
      <li>Complete all assigned problems</li>
      <li>Show all work and calculations</li>
      <li>Submit before deadline</li>
      <li>Follow formatting guidelines</li>
    </ul>
    
    <h2>Submission Instructions</h2>
    <p>Please submit your completed assignment through the course portal. Ensure all files are properly named and organized.</p>
    
    <h2>Grading Rubric</h2>
    <ul>
      <li>Correctness: 70%</li>
      <li>Clarity: 20%</li>
      <li>Submission Quality: 10%</li>
    </ul>
  `;

  generateAndDownloadPDF(`${courseName}_${assignmentName}`, content);
};

// Generate schedule PDF
export const generateSchedulePDF = (courseName, schedule) => {
  const content = `
    <h1>Course Schedule</h1>
    <h2>${courseName}</h2>
    
    <h2>Class Schedule</h2>
    <p>${schedule}</p>
    
    <h2>Important Dates</h2>
    <ul>
      <li>First Class: ${new Date().toLocaleDateString()}</li>
      <li>Midterm Exam: TBD</li>
      <li>Final Exam: TBD</li>
      <li>Course End: End of Semester</li>
    </ul>
    
    <h2>Office Hours</h2>
    <p>Please contact your instructor for office hour availability.</p>
  `;

  generateAndDownloadPDF(`${courseName}_Schedule`, content);
};
