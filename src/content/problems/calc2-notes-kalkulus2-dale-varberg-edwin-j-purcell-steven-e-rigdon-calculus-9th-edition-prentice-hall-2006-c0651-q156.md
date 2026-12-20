---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q156"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 156
question_label: "12.9 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q156.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

2. Find the maximum of $f(x,y)=xy$ subject to the constraint $g(x,y)=4x^{2}+9y^{2}-36=0$.

## Hint

The constraint is an ellipse. Parametrize it as $x=3\cos t$, $y=2\sin t$ and maximize $6\sin t\cos t$.

## Solution

Lagrange's equations with $\nabla f=(y,x)$ and $\nabla g=(8x,18y)$:
$$y=8\lambda x,\qquad x=18\lambda y.$$
Multiplying gives $xy=144\lambda^{2}xy$, so $\lambda^{2}=\frac{1}{144}$ (as $xy\ne 0$ at the maximum), that is $\lambda=\pm\frac{1}{12}$. From $x=18\lambda y$ and the constraint one gets $x^{2}=18\lambda\, yx$... A shorter route is the parametrization $x=3\cos t$, $y=2\sin t$, which satisfies the constraint, so
$$f=6\sin t\cos t=3\sin(2t)\le 3.$$
The maximum is $3$, attained at $t=\frac{\pi}{4}$ or $t=\frac{5\pi}{4}$, that is at $\left(\frac{3}{\sqrt2},\sqrt2\right)$ and $\left(-\frac{3}{\sqrt2},-\sqrt2\right)$.
