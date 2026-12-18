---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q024"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 24
question_label: "6.1 Exercise 24"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q024.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many positive integers between 1000 and 9999 inclusive

a) are divisible by 9?

b) are even?

c) have distinct digits?

d) are not divisible by 3?

e) are divisible by 5 or 7?

f) are not divisible by either 5 or 7?

g) are divisible by 5 but not by 7?

h) are divisible by 5 and 7?

## Hint

There are 9000 integers in the range. Use floors for divisibility counts, the product rule for distinct digits, and inclusion-exclusion for the unions.

## Solution

There are $9000$ integers from 1000 to 9999.

a) $1111 - 111 = \boxed{1000}$.

b) Exactly half are even: $\boxed{4500}$.

c) $9 \cdot 9 \cdot 8 \cdot 7 = \boxed{4536}$ (choose thousands, hundreds, tens, units with no repetition).

d) Multiples of 3: $3000$, so $9000 - 3000 = \boxed{6000}$.

e) Multiples of 5: $1800$; of 7: $1428 - 142 = 1286$; of 35: $285 - 28 = 257$. Hence $1800 + 1286 - 257 = \boxed{2829}$.

f) $9000 - 2829 = \boxed{6171}$.

g) $1800 - 257 = \boxed{1543}$.

h) $\boxed{257}$.
