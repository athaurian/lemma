---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q342"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "5.2 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q342.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Do Problem 23 assuming that every cross section by a plane perpendicular to the $x$-axis is an isosceles triangle with base on the $xy$-plane and altitude 4. Hint: To complete the evaluation, interpret $\int_{-2}^{2}\sqrt{4-x^2}\,dx$ as the area of a semicircle.

## Hint

The triangle area is $\frac12 \cdot \text{base} \cdot \text{altitude} = \frac12\left(2\sqrt{4-x^2}\right)(4) = 4\sqrt{4-x^2}$.

## Solution

Each cross section is an isosceles triangle with base $2\sqrt{4-x^2}$ and altitude $4$, so its area is $4\sqrt{4-x^2}$:
$$V = \int_{-2}^{2}4\sqrt{4-x^2}\,dx = 4\cdot\frac{\pi\cdot 2^2}{2} = \boxed{8\pi}\approx 25.1,$$
using the hint that $\int_{-2}^{2}\sqrt{4-x^2}\,dx$ is the area of the semicircle of radius $2$.
