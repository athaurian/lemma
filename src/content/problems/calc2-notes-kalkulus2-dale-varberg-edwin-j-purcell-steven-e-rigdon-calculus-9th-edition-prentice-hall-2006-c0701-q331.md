---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q331"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 30
question_label: "14.2 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q331.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A wire of constant density $k$ has the shape $|x| + |y| = a$. Find its moment of inertia with respect to the $y$-axis and with respect to the $z$-axis.

## Hint

$I_y = \int (x^2+z^2)\,dm = k\int x^2\,ds$ (the wire lies in $z = 0$), and $I_z = k\int (x^2+y^2)\,ds$. Use one side $y = a-x$ with $ds = \sqrt{2}\,dx$ and multiply by $4$.

## Solution

On one side, $y = a-x$, $0 \le x \le a$, and $ds = \sqrt{2}\,dx$. The four sides are congruent, so

For $I_y$, since $z = 0$ on the wire,
$$I_y = k\int_C x^2\,ds = 4k\int_0^a x^2\sqrt{2}\,dx = \frac{4\sqrt{2}}{3}ka^3.$$

For $I_z$, $x^2+y^2 = x^2+(a-x)^2$,
$$I_z = k\int_C (x^2+y^2)\,ds = 4k\sqrt{2}\int_0^a (2x^2-2ax+a^2)\,dx = 4k\sqrt{2}\cdot\frac{2a^3}{3} = \frac{8\sqrt{2}}{3}ka^3.$$
