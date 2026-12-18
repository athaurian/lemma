---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q166"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 39
question_label: "6.3 Exercise 39"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q166.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 10 contain at least three 1s and at least three 0s?

## Hint

Subtract the strings with at most two 1s or at most two 0s from all $2^{10}$ strings.

## Solution

The two bad classes are disjoint (a string cannot have at most two 1s and at most two 0s with length 10), so
$$2^{10} - 2\sum_{k=0}^{2}\binom{10}{k} = 1024 - 2 \cdot 56 = \boxed{912}.$$
