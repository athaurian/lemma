---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 116
question_label: "12.8 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q116.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

16. Use the methods of this section to find the shortest distance from the origin to the plane $x+2y+3z=12$.

## Hint

Minimize the square of the distance, $d^{2}=x^{2}+y^{2}+z^{2}$, subject to the plane equation. A Lagrange multiplier keeps the constraint in one equation.

## Solution

Minimize $d^{2}=x^{2}+y^{2}+z^{2}$ subject to $x+2y+3z=12$. Lagrange's equations $2x=\lambda$, $2y=2\lambda$, $2z=3\lambda$ give
$$x=\frac{\lambda}{2},\qquad y=\lambda,\qquad z=\frac{3\lambda}{2}.$$
The constraint gives $\frac{\lambda}{2}+2\lambda+\frac{9\lambda}{2}=7\lambda=12$, so $\lambda=\frac{12}{7}$ and
$$(x,y,z)=\left(\frac67,\frac{12}{7},\frac{18}{7}\right).$$
Then
$$d^{2}=\frac{36+144+324}{49}=\frac{504}{49}=\frac{72}{7},$$
so the minimum distance is $d=\sqrt{\frac{72}{7}}=\frac{6\sqrt{14}}{7}=\frac{12}{\sqrt{14}}$.
