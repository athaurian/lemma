---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q18.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many strings of 20-decimal digits are there that contain two 0s, four 1s, three 2s, one 3, two 4s, three 5s, two 7s, and three 9s?

## Hint

The digit counts add to 20. Count arrangements of a multiset with the multinomial coefficient.

## Solution

The prescribed counts are $2+4+3+1+2+3+2+3 = 20$, so every string uses exactly these 20 digits. The number of arrangements is

$$\frac{20!}{2!\,4!\,3!\,1!\,2!\,3!\,2!\,3!} = \boxed{58663725120000}.$$
