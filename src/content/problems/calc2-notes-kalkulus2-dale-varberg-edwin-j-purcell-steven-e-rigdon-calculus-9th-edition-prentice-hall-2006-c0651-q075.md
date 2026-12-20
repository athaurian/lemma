---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 75
question_label: "12.7 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

5. $z=\frac{x^{2}}{4}+\frac{y^{2}}{4}$; $(2,2,2)$

## Hint

Write the surface as $F=x^{2}/4+y^{2}/4-z=0$.

## Solution

Write $F(x,y,z)=\frac{x^{2}}{4}+\frac{y^{2}}{4}-z=0$. Then
$$\nabla F=\left(\frac{x}{2},\frac{y}{2},-1\right),\qquad \nabla F(2,2,2)=(1,1,-1).$$
The tangent plane is
$$(x-2)+(y-2)-(z-2)=0,$$
so
$$x+y-z=2.$$