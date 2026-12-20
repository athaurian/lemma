---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 74
question_label: "12.7 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

4. $x^{2}+y^{2}-z^{2}=4$; $(2,1,1)$

## Hint

For $F=x^{2}+y^{2}-z^{2}-4$, the normal is $\nabla F=(2x,2y,-2z)$ evaluated at the point.

## Solution

Write $F=x^{2}+y^{2}-z^{2}-4=0$. Then
$$\nabla F=(2x,2y,-2z),\qquad \nabla F(2,1,1)=(4,2,-2).$$
The tangent plane is
$$4(x-2)+2(y-1)-2(z-1)=0,$$
which, after dividing by 2, becomes
$$2x+y-z=4+1-1=4.$$