---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q065"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 65
question_label: "6.1 Exercise 65"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q065.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Use the principle of inclusion-exclusion to find the number of positive integers less than 1,000,000 that are not divisible by either 4 or by 6.

## Hint

Count the multiples of 4, of 6, and of 12 below one million, then subtract from 999,999.

## Solution

Below $1{,}000{,}000$ there are $249{,}999$ multiples of 4, $166{,}666$ multiples of 6, and $83{,}333$ multiples of 12. The number divisible by 4 or 6 is
$$249{,}999 + 166{,}666 - 83{,}333 = 333{,}332,$$
so the number divisible by neither is
$$999{,}999 - 333{,}332 = \boxed{666{,}667}.$$
