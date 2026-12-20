---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q078"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 78
question_label: "12.7 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q078.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

8. $z=x^{1/2}+y^{1/2}$; $(1,4,3)$

## Hint

Write the surface as $F=\sqrt{x}+\sqrt{y}-z=0$.

## Solution

Write $F(x,y,z)=\sqrt{x}+\sqrt{y}-z=0$. Then
$$\nabla F=\left(\frac{1}{2\sqrt{x}},\frac{1}{2\sqrt{y}},-1\right),\qquad \nabla F(1,4,3)=\left(\frac12,\frac14,-1\right).$$
The tangent plane is
$$\frac12(x-1)+\frac14(y-4)-(z-3)=0.$$
Multiplying by 4,
$$2(x-1)+(y-4)-4(z-3)=0,$$
so
$$2x+y-4z=-6.$$