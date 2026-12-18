---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q191"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 16
question_label: "6.4 Exercise 16"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q191.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

The row of Pascal's triangle containing the binomial coefficients $\binom{10}{k}$, $0 \le k \le 10$, is:
$$1\quad 10\quad 45\quad 120\quad 210\quad 252\quad 210\quad 120\quad 45\quad 10\quad 1$$
Use Pascal's identity to produce the row immediately following this row in Pascal's triangle.

## Hint

Each entry is the sum of the two entries above it.

## Solution

Adding adjacent entries gives
$$\boxed{1\quad 11\quad 55\quad 165\quad 330\quad 462\quad 462\quad 330\quad 165\quad 55\quad 11\quad 1},$$
the row $\binom{11}{k}$, $0 \le k \le 11$.
