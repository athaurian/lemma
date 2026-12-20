---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q399"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q399.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

The region bounded by $y = e^{-x^2}$, $y = 0$, $x = 0$, and $x = 1$ is revolved about the y-axis. Find the volume of the resulting solid.

## Hint

Revolving about the y-axis suggests cylindrical shells.

## Solution

Using cylindrical shells of radius $x$, height $e^{-x^2}$, and thickness $dx$,
$$V = 2\pi\int_0^1 x e^{-x^2}\,dx.$$
Let $u = -x^2$. Then $du = -2x\,dx$, so $x\,dx = -\frac{1}{2}du$ and
$$V = 2\pi\left[-\frac{1}{2}e^{-x^2}\right]_0^1 = \pi\left(1 - e^{-1}\right).$$

$$\boxed{\pi\left(1 - \frac{1}{e}\right)}$$

