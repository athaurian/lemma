---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 84
question_label: "12.7 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q084.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

14. Find a point on the surface $z=2x^{2}+3y^{2}$ where the tangent plane is parallel to the plane $8x-3y-z=0$.

## Hint

Two planes are parallel exactly when their normals are parallel. For $F=2x^{2}+3y^{2}-z$, the normal is $(4x,6y,-1)$.

## Solution

The plane $8x-3y-z=0$ has normal $(8,-3,-1)$. The normal to the surface at a point is
$$(4x,6y,-1),$$
and it must be a multiple of $(8,-3,-1)$. Since the $z$-components agree, the multiplier is $1$, so
$$4x=8,\qquad 6y=-3,$$
giving $x=2$ and $y=-1/2$. Then
$$z=2(2)^{2}+3\left(-\frac12\right)^{2}=8+\frac34=\frac{35}{4}.$$
So the point is $(2,-1/2,35/4)$.