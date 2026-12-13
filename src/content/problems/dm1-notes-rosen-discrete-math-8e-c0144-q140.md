---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q140"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q140.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Determine whether $f : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$ is onto if

a) $f(m, n) = 2m - n$. $\quad$ b) $f(m, n) = m^2 - n^2$. $\quad$ c) $f(m, n) = m + n + 1$. $\quad$ d) $f(m, n) = |m| - |n|$. $\quad$ e) $f(m, n) = m^2 - 4$.

## Hint

For "onto", exhibit a preimage for every target $k$ (in terms of $k$). For "not onto", find one target that cannot be hit, and prove it (e.g. by a parity argument or a bound).

## Solution

a) $f(m, n) = 2m - n$: onto ($m = 0$, $n = -k$ gives $k$).

b) $f(m, n) = m^2 - n^2$: not onto. Indeed $m^2 - n^2 = (m-n)(m+n)$ and the two factors have the same parity, so the product is odd or divisible by 4. The value $k = 2$ is impossible.

c) $f(m, n) = m + n + 1$: onto ($m = k - 1$, $n = 0$).

d) $f(m, n) = |m| - |n|$: onto ($m = k$, $n = 0$ for $k \ge 0$; $m = 0$, $n = -k$ for $k < 0$).

e) $f(m, n) = m^2 - 4$: not onto (it does not depend on $n$ and only takes values $k - 4$ where $k$ is a perfect square; e.g. 2 is impossible since $m^2 = 6$ has no integer solution).
