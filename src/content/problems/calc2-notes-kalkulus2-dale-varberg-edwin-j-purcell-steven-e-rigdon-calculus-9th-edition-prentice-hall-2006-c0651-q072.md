---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 72
question_label: "12.7 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q072.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

2. $8x^{2}+y^{2}+8z^{2}=16$; $(1,2,\sqrt{2}/2)$

## Hint

For $F=8x^{2}+y^{2}+8z^{2}-16$, the normal is $\nabla F=(16x,2y,16z)$ evaluated at the point.

## Solution

Write $F=8x^{2}+y^{2}+8z^{2}-16=0$. Then
$$\nabla F=(16x,2y,16z),\qquad \nabla F(1,2,\sqrt{2}/2)=(16,4,8\sqrt{2}).$$
The tangent plane is
$$16(x-1)+4(y-2)+8\sqrt{2}\left(z-\frac{\sqrt{2}}{2}\right)=0.$$
Dividing by 4,
$$4(x-1)+(y-2)+2\sqrt{2}\left(z-\frac{\sqrt{2}}{2}\right)=0,$$
so
$$4x+y+2\sqrt{2}z=4+2+2=8.$$