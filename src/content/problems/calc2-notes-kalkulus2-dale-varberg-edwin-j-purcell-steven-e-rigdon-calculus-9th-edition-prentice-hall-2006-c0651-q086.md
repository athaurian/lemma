---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q086"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 86
question_label: "12.7 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

16. Show that the surfaces $z=x^{2}y$ and $y=\frac{1}{4}x^{2}+\frac{3}{4}$ intersect at $(1,1,1)$ and have perpendicular tangent planes there.

## Hint

Show the two gradient vectors at $(1,1,1)$ are orthogonal, that is, their dot product is zero.

## Solution

First check the intersection point: $x^{2}y=1$ and $\frac14 x^{2}+\frac34=1$, so $(1,1,1)$ lies on both surfaces.

Write $F=x^{2}y-z$ and $G=\frac14 x^{2}+\frac34-y$. Then
$$\nabla F=(2xy,x^{2},-1),\qquad \nabla G=\left(\frac{x}{2},-1,0\right),$$
so at $(1,1,1)$,
$$\nabla F=(2,1,-1),\qquad \nabla G=\left(\frac12,-1,0\right).$$
Their dot product is
$$2\cdot\frac12+1\cdot(-1)+(-1)\cdot 0=1-1+0=0.$$
Hence the normal vectors, and therefore the tangent planes, are perpendicular.