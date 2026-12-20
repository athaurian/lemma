---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q085"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 85
question_label: "12.7 Exercise 15"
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

15. Show that the surfaces $x^{2}+4y+z^{2}=0$ and $x^{2}+y^{2}+z^{2}-6z+7=0$ are tangent to each other at $(0,-1,2)$; that is, show that they have the same tangent plane at $(0,-1,2)$.

## Hint

Compare the gradient vectors at $(0,-1,2)$. If they are parallel, the tangent planes coincide.

## Solution

Let
$$F=x^{2}+4y+z^{2},\qquad G=x^{2}+y^{2}+z^{2}-6z+7.$$
At $(0,-1,2)$, both points lie on the surfaces:
$$F(0,-1,2)=0-4+4=0,\qquad G(0,-1,2)=0+1+4-12+7=0.$$
The gradients are
$$\nabla F=(2x,4,2z),\qquad \nabla G=(2x,2y,2z-6),$$
so at $(0,-1,2)$,
$$\nabla F=(0,4,4),\qquad \nabla G=(0,-2,-2).$$
Since $(0,4,4)=-2(0,-2,-2)$, the normals are parallel and the tangent planes coincide. Both are given by
$$4(y+1)+4(z-2)=0,$$
that is, $y+z=1$ (the second surface gives $-2(y+1)-2(z-2)=0$, the same plane).