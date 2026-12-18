---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q069"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 69
question_label: "6.1 Exercise 69"
points: null
language: "en"
topics:
  - "counting-rules"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q069.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Use a tree diagram to determine the number of subsets of $\{3, 7, 9, 11, 24\}$ with the property that the sum of the elements in the subset is less than 28.

## Hint

Split on whether 24 is in the subset.

## Solution

Without 24: all $2^4 = 16$ subsets of $\{3, 7, 9, 11\}$ have sum at most $30$; only the full set has sum $30 \ge 28$, so $15$ qualify. With 24: the remaining elements must sum to less than $4$, which allows the empty set and $\{3\}$: $2$ subsets. Total $15 + 2 = \boxed{17}$.
