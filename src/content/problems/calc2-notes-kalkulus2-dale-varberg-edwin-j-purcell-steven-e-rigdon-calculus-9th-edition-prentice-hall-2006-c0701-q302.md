---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "14.2 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q302.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x^3 + y)\,ds; \quad C \text{ is the curve } x = 3t,\ y = t^3,\ 0 \le t \le 1.$$

## Hint

Use $ds = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$ and substitute $x$ and $y$ in terms of $t$.

## Solution

Here $x' = 3$ and $y' = 3t^2$, so
$$ds = \sqrt{9 + 9t^4}\,dt = 3\sqrt{1+t^4}\,dt.$$
Also $x^3 + y = 27t^3 + t^3 = 28t^3$. Hence
$$\int_C (x^3+y)\,ds = \int_0^1 28t^3\cdot 3\sqrt{1+t^4}\,dt = 84\int_0^1 t^3\sqrt{1+t^4}\,dt.$$
With $u = 1+t^4$, $du = 4t^3dt$,
$$84\int_0^1 t^3\sqrt{1+t^4}\,dt = 84\cdot\frac{1}{4}\cdot\frac{2}{3}\left[(1+t^4)^{3/2}\right]_0^1 = 14(2\sqrt{2}-1).$$
