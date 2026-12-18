---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q163"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 36
question_label: "6.3 Exercise 36"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q163.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a department contains 10 men and 15 women. How many ways are there to form a committee with six members if it must have more women than men?

## Hint

Sum over the cases of 4, 5, or 6 women.

## Solution

A six-person committee with more women than men has 4, 5, or 6 women:
$$\binom{15}{4}\binom{10}{2} + \binom{15}{5}\binom{10}{1} + \binom{15}{6} = 61{,}425 + 30{,}030 + 5005 = \boxed{96{,}460}.$$
