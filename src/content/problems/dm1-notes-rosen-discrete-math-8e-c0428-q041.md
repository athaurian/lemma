---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q041"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 41
question_label: "6.1 Exercise 41"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q041.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

A palindrome is a string whose reversal is identical to the string. How many bit strings of length $n$ are palindromes?

## Hint

A palindrome is determined by its first half.

## Solution

A bit string palindrome is determined by its first $\lceil n/2 \rceil$ bits, since the remaining bits are forced by symmetry. Hence there are $\boxed{2^{\lceil n/2 \rceil}}$ palindromes of length $n$.
