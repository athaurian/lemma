---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q138"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 11
question_label: "6.3 Exercise 11"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q138.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 10 contain

a) exactly four 1s?

b) at most four 1s?

c) at least four 1s?

d) an equal number of 0s and 1s?

## Hint

A bit string with exactly $k$ ones is determined by the positions of the ones: $\binom{10}{k}$. Use complements and sums for the other parts.

## Solution

a) $\binom{10}{4} = \boxed{210}$

b) $\sum_{k=0}^{4} \binom{10}{k} = 1 + 10 + 45 + 120 + 210 = \boxed{386}$

c) $2^{10} - \sum_{k=0}^{3} \binom{10}{k} = 1024 - 176 = \boxed{848}$

d) $\binom{10}{5} = \boxed{252}$
