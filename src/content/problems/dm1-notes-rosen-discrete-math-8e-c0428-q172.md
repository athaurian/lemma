---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q172"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 45
question_label: "6.3 Exercise 45"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q172.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there for a horse race with three horses to finish if ties are possible? [Note: Two or three horses may tie.]

## Hint

Count the ordered partitions of the three horses by finishing time.

## Solution

No ties: $3! = 6$. Exactly two tie: choose the pair (3) and order the pair and the single horse (2): 6. All three tie: 1. Total $6 + 6 + 1 = \boxed{13}$.
