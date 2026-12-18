---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q108"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 30
question_label: "6.2 Exercise 30"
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
references:
  - kind: problem
    label: Exercise 29
    id: dm1-notes-rosen-discrete-math-8e-c0428-q107

---

## Problem

Use Exercise 29 to show that among any group of 20 people (where any two people are either friends or enemies), there are either four mutual friends or four mutual enemies.

## Hint

Pick one person and split the other 19 into friends and enemies. One side has at least 10 people, then apply Exercise 29 to that side.

## Solution

Pick a person $v$. Among the other 19 people, at least 10 are friends of $v$ or at least 10 are enemies of $v$ (otherwise at most $9 + 9 = 18$ people would be covered).

If 10+ people are friends of $v$: among 10 people, Exercise 29 gives either three mutual friends or four mutual enemies, and either three mutual enemies or four mutual friends. Four mutual enemies or four mutual friends finish the job; three mutual friends together with $v$ give four mutual friends.

If 10+ people are enemies of $v$: Exercise 29 gives three mutual enemies, which together with $v$ give four mutual enemies, or four mutual friends, which finish the job.
