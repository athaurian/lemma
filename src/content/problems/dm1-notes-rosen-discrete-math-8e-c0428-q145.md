---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q145"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 18
question_label: "6.3 Exercise 18"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q145.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

A coin is flipped eight times where each flip comes up either heads or tails. How many possible outcomes

a) are there in total?

b) contain exactly three heads?

c) contain at least three heads?

d) contain the same number of heads and tails?

## Hint

An outcome is a bit string of length 8, with heads counted by $\binom{8}{k}$.

## Solution

a) $2^8 = \boxed{256}$

b) $\binom{8}{3} = \boxed{56}$

c) $256 - \left(\binom{8}{0} + \binom{8}{1} + \binom{8}{2}\right) = 256 - 37 = \boxed{219}$

d) $\binom{8}{4} = \boxed{70}$
