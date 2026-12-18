---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 9
question_label: "2.4 #9"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q09.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
---

## Problem

Find the first five terms of the sequence defined by each of these recurrence relations and initial conditions.

a) $a_n = 6a_{n-1}$, $a_0 = 2$

b) $a_n = a_{n-1}^2$, $a_1 = 2$

c) $a_n = a_{n-1} + 3a_{n-2}$, $a_0 = 1$, $a_1 = 2$

d) $a_n = n a_{n-1} + n^2 a_{n-2}$, $a_0 = 1$, $a_1 = 1$

e) $a_n = a_{n-1} + a_{n-3}$, $a_0 = 1$, $a_1 = 2$, $a_2 = 0$

## Hint

Apply the recurrence one index at a time, using the initial conditions for the smallest indices.

## Solution

a) $\boxed{2, 12, 72, 432, 2592}$.

b) $\boxed{2, 4, 16, 256, 65536}$.

c) $\boxed{1, 2, 5, 11, 26}$ (since $a_2 = 2 + 3 \cdot 1 = 5$, $a_3 = 5 + 3 \cdot 2 = 11$, $a_4 = 11 + 3 \cdot 5 = 26$).

d) $\boxed{1, 1, 6, 27, 204}$ (since $a_2 = 2 \cdot 1 + 4 \cdot 1 = 6$, $a_3 = 3 \cdot 6 + 9 \cdot 1 = 27$, $a_4 = 4 \cdot 27 + 16 \cdot 6 = 204$).

e) $\boxed{1, 2, 0, 1, 3}$ (since $a_3 = a_2 + a_0 = 1$, $a_4 = a_3 + a_1 = 3$).
