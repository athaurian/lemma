---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "14.2 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C y\,dx + x^2\,dy; \quad C \text{ is the curve } x = 2t,\ y = t^2 - 1,\ 0 \le t \le 2.$$

## Hint

Substitute $x$, $y$, $dx = 2\,dt$, $dy = 2t\,dt$ and integrate in $t$.

## Solution

With $x = 2t$, $y = t^2-1$, $dx = 2\,dt$, $dy = 2t\,dt$,
$$\int_C y\,dx + x^2\,dy = \int_0^2 \left[(t^2-1)\cdot 2 + 4t^2\cdot 2t\right]dt = \int_0^2 (2t^2 - 2 + 8t^3)\,dt.$$
Thus
$$\left[\frac{2t^3}{3} - 2t + 2t^4\right]_0^2 = \frac{16}{3} - 4 + 32 = \frac{100}{3}.$$
