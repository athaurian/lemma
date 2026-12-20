---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.7 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-20, sketch the solid $S$. Then write an iterated integral for

$$\iiint_S f(x,y,z)\,dV$$

$S$ is the region in the first octant bounded by the surface $z=9-x^2-y^2$ and the coordinate planes.

## Hint

The projection in the $xy$-plane is the quarter disk $x,y\ge 0$, $x^2+y^2\le 9$.

## Solution

In the first octant, $z$ runs from $0$ to $9-x^2-y^2$, and the projection is the quarter disk $x\ge 0$, $y\ge 0$, $x^2+y^2\le 9$: $$\iiint_S f\,dV = \boxed{\int_0^3\int_0^{\sqrt{9-x^2}}\int_0^{9-x^2-y^2} f(x,y,z)\,dz\,dy\,dx}$$
