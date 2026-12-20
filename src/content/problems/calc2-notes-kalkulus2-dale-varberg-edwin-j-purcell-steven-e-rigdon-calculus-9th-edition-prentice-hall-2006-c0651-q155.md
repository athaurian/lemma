---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 155
question_label: "12.9 Exercise 1"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

1. Find the minimum of $f(x,y)=x^{2}+y^{2}$ subject to the constraint $g(x,y)=xy-3=0$.

## Hint

With Lagrange's equations $2x=\lambda y$ and $2y=\lambda x$, multiply or divide to get $x^{2}=y^{2}$, then use $xy=3$.

## Solution

$\nabla f=(2x,2y)$ and $\nabla g=(y,x)$, so
$$2x=\lambda y,\qquad 2y=\lambda x.$$
Multiplying the first equation by $x$ and the second by $y$ gives $2x^{2}=\lambda xy=2y^{2}$, so $x^{2}=y^{2}$. Since $xy=3>0$, $x$ and $y$ have the same sign and $x=y=\pm\sqrt3$.

Then
$$f=3+3=6.$$
The minimum is $6$, at $(\sqrt3,\sqrt3)$ and $(-\sqrt3,-\sqrt3)$.
