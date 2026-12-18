---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q143"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 16
question_label: "6.3 Exercise 16"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q143.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many subsets with an odd number of elements does a set with 10 elements have?

## Hint

$\sum_{k \text{ odd}} \binom{10}{k}$, or the fact that exactly half of all subsets of a nonempty set have odd size.

## Solution

For a nonempty set half of the $2^{10}$ subsets have an odd number of elements, so the answer is $2^9 = \boxed{512}$.
