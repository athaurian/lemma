---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "14.2 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q307.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x^2 + y^2 + z^2)\,ds; \quad C \text{ is the curve } x = 4\cos t,\ y = 4\sin t,\ z = 3t,\ 0 \le t \le 2\pi.$$

## Hint

$x^2+y^2 = 16$ on $C$, and $ds = \sqrt{(-4\sin t)^2 + (4\cos t)^2 + 3^2}\,dt$.

## Solution

Here $x' = -4\sin t$, $y' = 4\cos t$, $z' = 3$, so
$$ds = \sqrt{16\sin^2 t + 16\cos^2 t + 9}\,dt = 5\,dt.$$
Also $x^2+y^2+z^2 = 16 + 9t^2$. Hence
$$\int_C (x^2+y^2+z^2)\,ds = \int_0^{2\pi} 5(16+9t^2)\,dt = 5\left[16t + 3t^3\right]_0^{2\pi} = 160\pi + 120\pi^3.$$
