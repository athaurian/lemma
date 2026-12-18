---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q003"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 3
question_label: "6.1 Exercise 3"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q003.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 439)"
rubric_files: []
has_diagram: false
---

## Problem

A multiple-choice test contains 10 questions. There are four possible answers for each question.

a) In how many ways can a student answer the questions on the test if the student answers every question?

b) In how many ways can a student answer the questions on the test if the student can leave answers blank?

## Hint

Each question is an independent task, so multiply the number of options per question. Leaving an answer blank is one extra option per question.

## Solution

a) With every question answered there are $4$ choices for each of the $10$ questions, so $4^{10} = \boxed{1{,}048{,}576}$ answer sheets.

b) If blanks are allowed, each question has $5$ possibilities (four answers or blank), so $5^{10} = \boxed{9{,}765{,}625}$ answer sheets.
