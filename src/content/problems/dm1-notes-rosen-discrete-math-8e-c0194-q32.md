---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 32
question_label: "2.4 #32"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q32.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

Find the value of each of these sums.

a) $\sum_{j=0}^{8} (1 + (-1)^j)$

b) $\sum_{j=0}^{8} (3^j - 2^j)$

c) $\sum_{j=0}^{8} (2 \cdot 3^j + 3 \cdot 2^j)$

d) $\sum_{j=0}^{8} (2^{j+1} - 2^j)$

## Hint

Split each sum into standard geometric sums, or write out the terms. Part (a) vanishes for odd $j$, and part (d) telescopes.

## Solution

a) Only the five even indices $j = 0, 2, 4, 6, 8$ contribute 2 each: $5 \cdot 2 = \boxed{10}$.

b) $\dfrac{3^9 - 1}{2} - (2^9 - 1) = 9841 - 511 = \boxed{9330}$.

c) $2 \cdot \dfrac{3^9 - 1}{2} + 3 \cdot (2^9 - 1) = 19682 + 1533 = \boxed{21215}$.

d) Telescoping: $2^9 - 2^0 = \boxed{511}$.
