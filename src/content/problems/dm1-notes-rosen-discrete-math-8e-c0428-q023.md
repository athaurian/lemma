---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q023"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 23
question_label: "6.1 Exercise 23"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q023.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many positive integers between 100 and 999 inclusive

a) are divisible by 7?

b) are odd?

c) have the same three decimal digits?

d) are not divisible by 4?

e) are divisible by 3 or 4?

f) are not divisible by either 3 or 4?

g) are divisible by 3 but not by 4?

h) are divisible by 3 and 4?

## Hint

There are 900 integers in the range. Count each divisibility condition with floors, then use complements and inclusion-exclusion.

## Solution

There are $900$ integers from 100 to 999.

a) $\lfloor 999/7 \rfloor - \lfloor 99/7 \rfloor = 142 - 14 = \boxed{128}$.

b) Exactly half are odd: $\boxed{450}$.

c) $111, 222, \ldots, 999$: $\boxed{9}$.

d) Multiples of 4: $249 - 24 = 225$, so $900 - 225 = \boxed{675}$.

e) Multiples of 3: $333 - 33 = 300$; multiples of 4: $225$; multiples of 12: $83 - 8 = 75$. Hence $300 + 225 - 75 = \boxed{450}$.

f) $900 - 450 = \boxed{450}$.

g) $300 - 75 = \boxed{225}$.

h) $\boxed{75}$.
