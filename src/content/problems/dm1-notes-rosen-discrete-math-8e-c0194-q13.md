---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 13
question_label: "2.4 #13"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q13.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
---

## Problem

Is the sequence $\{a_n\}$ a solution of the recurrence relation $a_n = 8a_{n-1} - 16a_{n-2}$ if

a) $a_n = 0$?

b) $a_n = 1$?

c) $a_n = 2^n$?

d) $a_n = 4^n$?

e) $a_n = n4^n$?

f) $a_n = 2 \cdot 4^n + 3n4^n$?

g) $a_n = (-4)^n$?

h) $a_n = n^2 4^n$?

## Hint

The characteristic equation is $r^2 - 8r + 16 = (r - 4)^2$, so the solutions are exactly the sequences $(C_1 + C_2 n)4^n$. Alternatively, substitute each candidate directly.

## Solution

The general solution is $a_n = (C_1 + C_2 n)4^n$, since the characteristic equation has the double root $r = 4$.

a) Yes: take $C_1 = C_2 = 0$.

b) No: $8 \cdot 1 - 16 \cdot 1 = -8 \ne 1$.

c) No: $8 \cdot 2^{n-1} - 16 \cdot 2^{n-2} = (16 - 16)2^{n-2} = 0 \ne 2^n$.

d) Yes: take $C_1 = 1$, $C_2 = 0$.

e) Yes: take $C_1 = 0$, $C_2 = 1$.

f) Yes: take $C_1 = 2$, $C_2 = 3$.

g) No: $8(-4)^{n-1} - 16(-4)^{n-2} = (-4)^{n-2}(-32 - 16) = -3(-4)^n \ne (-4)^n$.

h) No: $8(n-1)^2 4^{n-1} - 16(n-2)^2 4^{n-2} = 4^n(n^2 - 2) \ne n^2 4^n$.
