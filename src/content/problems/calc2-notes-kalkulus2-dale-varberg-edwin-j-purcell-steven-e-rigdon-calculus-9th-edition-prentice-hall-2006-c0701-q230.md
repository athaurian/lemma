---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.10 Sample Test Problem 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-8, rewrite the iterated integral with the indicated order of integration. Make a sketch first.
$$\int_0^1\int_0^{(1-x)/2}\int_0^{1-x-2y} f(x,y,z)\,dz\,dy\,dx;\ dx\,dz\,dy$$

## Hint

The region is the tetrahedron $x\ge 0$, $y\ge 0$, $z\ge 0$, $x+2y+z\le 1$. Solve the plane inequality for $x$.

## Solution

The region is the tetrahedron bounded by the coordinate planes and the plane $x+2y+z = 1$. From $x+2y+z\le 1$ with $x\ge 0$ we get $x\le 1-2y-z$, which requires $2y+z\le 1$. Ordering the integrals as $dx\,dz\,dy$:
$$y\in\left[0,\frac{1}{2}\right], \qquad z\in[0,\,1-2y], \qquad x\in[0,\,1-2y-z],$$
so
$$\int_0^1\int_0^{(1-x)/2}\int_0^{1-x-2y} f(x,y,z)\,dz\,dy\,dx = \int_0^{1/2}\int_0^{1-2y}\int_0^{1-2y-z} f(x,y,z)\,dx\,dz\,dy.$$
