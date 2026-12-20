---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q169"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 169
question_label: "12.9 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q169.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 23"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 673
    excerpt: "Find the point on the paraboloid $z=x^{2}+y^{2}$ that is closest to $(1,2,0)$. What is the minimum distance?"
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

15. Problem 23

## Hint

This is Problem 23 of Section 12.8: find the point on $z=x^{2}+y^{2}$ closest to $(1,2,0)$. Minimize $(x-1)^{2}+(y-2)^{2}+z^{2}$ subject to $z-x^{2}-y^{2}=0$. The system is polynomial, so solve it numerically.

## Solution

Minimize $f=(x-1)^{2}+(y-2)^{2}+z^{2}$ subject to $g=z-x^{2}-y^{2}=0$. Lagrange's equations:
$$2(x-1)=-2\lambda x,\qquad 2(y-2)=-2\lambda y,\qquad 2z=\lambda.$$
So $\lambda=2z$ and
$$x-1=-2zx,\qquad y-2=-2zy,$$
that is $x=\frac{1}{1+2z}$ and $y=\frac{2}{1+2z}$. Substituting into $z=x^{2}+y^{2}$:
$$z(1+2z)^{2}=5.$$
This cubic has one positive root, and a numerical solution gives
$$z\approx 0.77226,\qquad x\approx 0.39300,\qquad y\approx 0.78601.$$
The minimum squared distance is
$$f\approx 2.43861,\qquad d\approx 1.56160.$$
