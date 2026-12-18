---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q144"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 17
question_label: "6.3 Exercise 17"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q144.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many subsets with more than two elements does a set with 100 elements have?

## Hint

Subtract the empty set, the 100 singletons, and the $\binom{100}{2}$ two-element subsets from $2^{100}$.

## Solution

$$2^{100} - 1 - 100 - \binom{100}{2} = 2^{100} - 1 - 100 - 4950 = \boxed{2^{100} - 5051}.$$
