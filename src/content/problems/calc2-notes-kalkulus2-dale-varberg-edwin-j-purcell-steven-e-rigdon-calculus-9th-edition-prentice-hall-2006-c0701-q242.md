---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q242"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.10 Sample Test Problem 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q242.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 738)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the mass of the solid in the first octant under the plane $x/a+y/b+z/c = 1$ ($a$, $b$, $c$ positive) if the density is $\delta(x,y,z) = kx$.

## Hint

For fixed $x$, $y$ runs from $0$ to $b(1-x/a)$ and $z$ from $0$ to $c(1-x/a-y/b)$.

## Solution

The solid is the tetrahedron $x\ge 0$, $y\ge 0$, $z\ge 0$, $\frac{x}{a}+\frac{y}{b}+\frac{z}{c}\le 1$. Integrate $z$ first:
$$m = \int_0^a\int_0^{b(1-x/a)}\int_0^{c(1-x/a-y/b)} kx\,dz\,dy\,dx.$$
The inner integral gives $kx\,c\left(1-\frac{x}{a}-\frac{y}{b}\right)$, and integrating in $y$:
$$\int_0^{b(1-x/a)} c\left(1-\frac{x}{a}-\frac{y}{b}\right)dy = c\cdot\frac{b}{2}\left(1-\frac{x}{a}\right)^2.$$
Hence
$$m = k\frac{bc}{2}\int_0^a x\left(1-\frac{x}{a}\right)^2 dx = k\frac{bc}{2}\cdot\frac{a^2}{12} = \boxed{\frac{ka^2bc}{24}}.$$
