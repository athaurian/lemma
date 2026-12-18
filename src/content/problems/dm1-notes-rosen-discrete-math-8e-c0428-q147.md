---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q147"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 20
question_label: "6.3 Exercise 20"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q147.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 10 have

a) exactly three 0s?

b) more 0s than 1s?

c) at least seven 1s?

d) at least three 1s?

## Hint

Count positions of 0s or 1s, and use symmetry for "more 0s than 1s".

## Solution

a) $\binom{10}{3} = \boxed{120}$

b) By symmetry, $(2^{10} - \binom{10}{5})/2 = (1024 - 252)/2 = \boxed{386}$

c) $\sum_{k=7}^{10} \binom{10}{k} = 120 + 45 + 10 + 1 = \boxed{176}$

d) $1024 - \sum_{k=0}^{2} \binom{10}{k} = 1024 - 56 = \boxed{968}$
