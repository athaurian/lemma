---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q073"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 73
question_label: "12.7 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q073.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

3. $x^{2}-y^{2}+z^{2}+1=0$; $(1,3,\sqrt{7})$

## Hint

For $F=x^{2}-y^{2}+z^{2}+1$, the normal is $\nabla F=(2x,-2y,2z)$ evaluated at the point.

## Solution

Write $F=x^{2}-y^{2}+z^{2}+1=0$. Then
$$\nabla F=(2x,-2y,2z),\qquad \nabla F(1,3,\sqrt{7})=(2,-6,2\sqrt{7}).$$
The tangent plane is
$$2(x-1)-6(y-3)+2\sqrt{7}(z-\sqrt{7})=0,$$
which, after dividing by 2, becomes
$$x-3y+\sqrt{7}z=1-9+7=-1.$$