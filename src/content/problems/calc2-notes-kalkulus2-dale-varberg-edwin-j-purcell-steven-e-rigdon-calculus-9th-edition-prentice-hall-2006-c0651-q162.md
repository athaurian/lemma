---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 162
question_label: "12.9 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q162.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

8. Find the minimum distance between the origin and the plane $x+3y-2z=4$.

## Hint

Minimize $x^{2}+y^{2}+z^{2}$ subject to $x+3y-2z=4$. Lagrange gives $(x,y,z)$ proportional to $(1,3,-2)$.

## Solution

Minimize $f=x^{2}+y^{2}+z^{2}$ subject to $g=x+3y-2z-4=0$. Lagrange's equations
$$2x=\lambda,\qquad 2y=3\lambda,\qquad 2z=-2\lambda$$
give $x=\frac{\lambda}{2}$, $y=\frac{3\lambda}{2}$, $z=-\lambda$. The constraint gives
$$\frac{\lambda}{2}+\frac{9\lambda}{2}+2\lambda=7\lambda=4,$$
so $\lambda=\frac{4}{7}$ and
$$(x,y,z)=\left(\frac27,\frac67,-\frac47\right).$$
Then
$$d^{2}=\frac{4+36+16}{49}=\frac{56}{49}=\frac{8}{7},$$
and the minimum distance is $d=\frac{2\sqrt{14}}{7}=\frac{4}{\sqrt{14}}$.
