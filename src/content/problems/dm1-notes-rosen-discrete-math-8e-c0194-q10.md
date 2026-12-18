---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 10
question_label: "2.4 #10"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q10.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
---

## Problem

Find the first six terms of the sequence defined by each of these recurrence relations and initial conditions.

a) $a_n = -2a_{n-1}$, $a_0 = -1$

b) $a_n = a_{n-1} - a_{n-2}$, $a_0 = 2$, $a_1 = -1$

c) $a_n = 3a_{n-1}^2$, $a_0 = 1$

d) $a_n = n a_{n-1} + a_{n-2}^2$, $a_0 = -1$, $a_1 = 0$

e) $a_n = a_{n-1} - a_{n-2} + a_{n-3}$, $a_0 = 1$, $a_1 = 1$, $a_2 = 2$

## Hint

Compute the terms in increasing order of $n$, substituting the known earlier terms each time.

## Solution

a) $\boxed{-1, 2, -4, 8, -16, 32}$.

b) $\boxed{2, -1, -3, -2, 1, 3}$.

c) $\boxed{1, 3, 27, 2187, 14348907, 617673396283947}$.

d) $\boxed{-1, 0, 1, 3, 13, 74}$ (since $a_2 = 2 \cdot 0 + (-1)^2 = 1$, $a_3 = 3 \cdot 1 + 0^2 = 3$, $a_4 = 4 \cdot 3 + 1^2 = 13$, $a_5 = 5 \cdot 13 + 3^2 = 74$).

e) $\boxed{1, 1, 2, 2, 1, 1}$.
