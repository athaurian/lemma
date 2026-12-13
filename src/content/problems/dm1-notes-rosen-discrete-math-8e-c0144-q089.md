---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q089"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q089.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Find the symmetric difference of $\{1, 3, 5\}$ and $\{1, 2, 3\}$.

## Hint

The symmetric difference keeps the elements in exactly one of the two sets: remove the common ones.

## Solution

$\{1, 3, 5\} \oplus \{1, 2, 3\} = (\{1, 3, 5\} - \{1, 2, 3\}) \cup (\{1, 2, 3\} - \{1, 3, 5\}) = \{5\} \cup \{2\} = \boxed{\{2, 5\}}$.
