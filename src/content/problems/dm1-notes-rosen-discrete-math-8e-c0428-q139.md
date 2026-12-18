---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q139"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 12
question_label: "6.3 Exercise 12"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q139.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 12 contain

a) exactly three 1s?

b) at most three 1s?

c) at least three 1s?

d) an equal number of 0s and 1s?

## Hint

Use $\binom{12}{k}$ for exactly $k$ ones and sum or complement as needed.

## Solution

a) $\binom{12}{3} = \boxed{220}$

b) $\sum_{k=0}^{3} \binom{12}{k} = 1 + 12 + 66 + 220 = \boxed{299}$

c) $2^{12} - \sum_{k=0}^{2} \binom{12}{k} = 4096 - 79 = \boxed{4017}$

d) $\binom{12}{6} = \boxed{924}$
