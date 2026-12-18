---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q54"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 54
question_label: "54"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q54.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to put five temporary employees into four identical offices?

## Hint

Offices may be empty, so this is the number of partitions of five people into at most four blocks.

## Solution

Distributing five distinguishable employees into four indistinguishable offices means partitioning the employees into at most four blocks. The count is

$$S(5,1) + S(5,2) + S(5,3) + S(5,4) = 1 + 15 + 25 + 10 = \boxed{51},$$

where $S(5,4) = \binom{5}{2} = 10$ places two employees together and the others alone.
