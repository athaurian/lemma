---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q68"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 68
question_label: "68"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q68.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many terms are there in the expansion of $(x + y + z)^{100}$?

## Hint

Use Exercise 64 with $m = 3$ and $n = 100$: terms correspond to exponent triples summing to 100.

## Solution

Each term has the form $x^a y^b z^c$ with $a + b + c = 100$ and $a, b, c \ge 0$. The number of such triples is

$$\binom{100 + 3 - 1}{3 - 1} = \binom{102}{2} = \boxed{5151}.$$
