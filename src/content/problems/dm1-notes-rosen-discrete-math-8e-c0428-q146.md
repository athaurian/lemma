---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q146"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 19
question_label: "6.3 Exercise 19"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q146.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

A coin is flipped 10 times where each flip comes up either heads or tails. How many possible outcomes

a) are there in total?

b) contain exactly two heads?

c) contain at most three tails?

d) contain the same number of heads and tails?

## Hint

Count the positions of heads with $\binom{10}{k}$.

## Solution

a) $2^{10} = \boxed{1024}$

b) $\binom{10}{2} = \boxed{45}$

c) at most three tails means at least seven heads: $\sum_{k=0}^{3} \binom{10}{k} = 1 + 10 + 45 + 120 = \boxed{176}$

d) $\binom{10}{5} = \boxed{252}$
