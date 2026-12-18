---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q45"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 45
question_label: "2.4 #45"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q45.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

What are the values of the following products?

a) $\prod_{i=0}^{10} i$

b) $\prod_{i=5}^{8} i$

c) $\prod_{i=1}^{100} (-1)^i$

d) $\prod_{i=1}^{10} 2$

## Hint

A product with a factor 0 is 0. For (c), count the negative factors: 50 of them. For (d), multiply ten copies of 2.

## Solution

a) The factor $i = 0$ makes the whole product $\boxed{0}$.

b) $5 \cdot 6 \cdot 7 \cdot 8 = \boxed{1680}$.

c) There are 50 odd indices among $1, \dots, 100$, so the product is $(-1)^{50} = \boxed{1}$.

d) $2^{10} = \boxed{1024}$.
