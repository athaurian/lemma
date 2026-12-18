---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q098"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 20
question_label: "6.2 Exercise 20"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that there are nine students in a discrete mathematics class at a small college.

a) Show that the class must have at least five male students or at least five female students.

b) Show that the class must have at least three male students or at least seven female students.

## Hint

a) Apply the generalized pigeonhole principle with two boxes. b) Argue by contradiction: if there were at most 2 males and at most 6 females, the class would have at most 8 students.

## Solution

a) With 9 students and 2 sexes, the generalized pigeonhole principle gives $\lceil 9/2 \rceil = 5$ students of one sex.

b) If there were at most 2 male and at most 6 female students, there would be at most $2 + 6 = 8 < 9$ students, a contradiction. Hence there are at least 3 males or at least 7 females.
