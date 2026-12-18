---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q29"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 29
question_label: "2.4 #29"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q29.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

What are the values of these sums?

a) $\sum_{k=1}^{5} (k + 1)$

b) $\sum_{j=0}^{4} (-2)^j$

c) $\sum_{i=1}^{10} 3$

d) $\sum_{j=0}^{8} (2^{j+1} - 2^j)$

## Hint

Write out the terms. Part (d) telescopes, since consecutive terms cancel.

## Solution

a) $2 + 3 + 4 + 5 + 6 = \boxed{20}$.

b) $1 - 2 + 4 - 8 + 16 = \boxed{11}$.

c) Ten copies of 3: $10 \cdot 3 = \boxed{30}$.

d) $\left(2^1 - 2^0\right) + \left(2^2 - 2^1\right) + \cdots + \left(2^9 - 2^8\right) = 2^9 - 2^0 = \boxed{511}$.
