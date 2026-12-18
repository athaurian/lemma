---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q099"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 21
question_label: "6.2 Exercise 21"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that every student in a discrete mathematics class of 25 students is a freshman, a sophomore, or a junior.

a) Show that there are at least nine freshmen, at least nine sophomores, or at least nine juniors in the class.

b) Show that there are either at least three freshmen, at least 19 sophomores, or at least five juniors in the class.

## Hint

a) Apply the generalized pigeonhole principle with three boxes. b) Argue by contradiction: if all three bounds failed, the class would have at most $2 + 18 + 4 = 24$ students.

## Solution

a) With 25 students and 3 class years, the generalized pigeonhole principle gives $\lceil 25/3 \rceil = 9$ students of one year.

b) If there were at most 2 freshmen, at most 18 sophomores, and at most 4 juniors, the class would have at most $2 + 18 + 4 = 24 < 25$ students, a contradiction. Hence one of the three bounds holds.
