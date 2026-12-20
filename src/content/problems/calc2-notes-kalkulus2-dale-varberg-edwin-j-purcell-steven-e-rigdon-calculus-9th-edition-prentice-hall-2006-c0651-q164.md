---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q164"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 164
question_label: "12.9 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q164.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

10. Find the minimum distance between the origin and the surface $x^{2}y-z^{2}+9=0$.

## Hint

Minimize $x^{2}+y^{2}+z^{2}$ subject to $x^{2}y-z^{2}+9=0$. Do not discard the case $z=0$: it gives the smallest distance.

## Solution

Minimize $f=x^{2}+y^{2}+z^{2}$ subject to $g=x^{2}y-z^{2}+9=0$. Lagrange's equations:
$$2x=2\lambda xy,\qquad 2y=\lambda x^{2},\qquad 2z=-2\lambda z.$$
The third equation gives $z=0$ or $\lambda=-1$.

**Case $z=0$.** Then $x^{2}y=-9$ and the first two equations give $\lambda y=1$ and $x^{2}=\frac{2y}{\lambda}=2y^{2}$. With $x^{2}y=-9$:
$$2y^{3}=-9\ \Longrightarrow\ y=-\left(\frac92\right)^{1/3}\approx -1.6510,\qquad x^{2}=2\left(\frac92\right)^{2/3}\approx 5.4514.$$
Here
$$f=x^{2}+y^{2}=3\left(\frac92\right)^{2/3}\approx 8.1771.$$

**Case $\lambda=-1$.** Then $x(1+y)=0$. If $x=0$ then $y=0$ and $z^{2}=9$, giving $f=9$. If $y=-1$ then $x^{2}=2$ and $z^{2}=7$, giving $f=10$.

The smallest value is $f\approx 8.1771$, so the minimum distance is
$$d=\sqrt{3}\left(\frac92\right)^{1/3}\approx 2.8595,$$
attained at $\left(\pm 2\left(\frac92\right)^{1/3}\sqrt{\frac12},\ -\left(\frac92\right)^{1/3},\ 0\right)$, that is approximately $(\pm 2.3348,\ -1.6510,\ 0)$.
