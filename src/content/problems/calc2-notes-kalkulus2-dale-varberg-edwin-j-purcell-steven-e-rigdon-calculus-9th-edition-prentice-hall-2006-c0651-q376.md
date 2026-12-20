---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q376"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 376
question_label: "13.3 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q376.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

31. Solid in the first octant bounded by the surface $9z=36-9x^{2}-4y^{2}$ and the coordinate planes

## Hint

Write $z=4-x^{2}-\frac{4y^{2}}{9}$ and use $x=2r\cos\theta$, $y=3r\sin\theta$ over the quarter disk $0\le r\le 1$.

## Solution

The surface is $z=4-x^{2}-\frac{4y^{2}}{9}$, zero on the ellipse $9x^{2}+4y^{2}=36$. With $x=2r\cos\theta$, $y=3r\sin\theta$ ($0\le r\le 1$, $0\le\theta\le\pi/2$, area element $6r\,dr\,d\theta$),
$$V=\int_{0}^{\pi/2}\int_{0}^{1}4(1-r^{2})\,6r\,dr\,d\theta=\frac{\pi}{2}\cdot 24\cdot\frac{1}{4}=3\pi.$$
