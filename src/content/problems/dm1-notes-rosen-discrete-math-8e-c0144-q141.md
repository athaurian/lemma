---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q141"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q141.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

15. Determine whether the function $f : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$ is onto if

a) $f(m, n) = m + n$. $\quad$ b) $f(m, n) = m^2 + n^2$. $\quad$ c) $f(m, n) = m$. $\quad$ d) $f(m, n) = |n|$. $\quad$ e) $f(m, n) = m - n$.

## Hint

As in the previous exercise: for each part either give a formula for a preimage of an arbitrary target $k$, or exhibit a target that cannot be reached.

## Solution

a) $f(m, n) = m + n$: onto ($m = k$, $n = 0$).

b) $f(m, n) = m^2 + n^2$: not onto (all values are $\ge 0$ and, e.g., $k = 3$ is not a sum of two squares).

c) $f(m, n) = m$: onto ($m = k$, $n = 0$).

d) $f(m, n) = |n|$: not onto (never negative, e.g. $k = -1$ has no preimage).

e) $f(m, n) = m - n$: onto ($m = k$, $n = 0$, or $m = 0$, $n = -k$).
