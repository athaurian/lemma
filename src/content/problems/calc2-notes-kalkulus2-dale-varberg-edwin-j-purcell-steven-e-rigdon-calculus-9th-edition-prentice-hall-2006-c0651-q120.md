---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 120
question_label: "12.8 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

20. A rectangular box, whose edges are parallel to the coordinate axes, is inscribed in the ellipsoid $96x^{2}+4y^{2}+4z^{2}=36$. What is the greatest possible volume for such a box?

## Hint

If $(x,y,z)$ is the vertex in the first octant, the volume is $V=8xyz$. Apply a Lagrange multiplier to $V$ with $96x^{2}+4y^{2}+4z^{2}=36$.

## Solution

By symmetry the box has vertices $(\pm x,\pm y,\pm z)$ with $x,y,z>0$, so $V=8xyz$ and
$$g=96x^{2}+4y^{2}+4z^{2}=36.$$
Lagrange's equations $\nabla V=\lambda\nabla g$ are
$$8yz=192\lambda x,\qquad 8xz=8\lambda y,\qquad 8xy=8\lambda z.$$
Multiplying them by $x$, $y$, $z$ respectively gives $8xyz=192\lambda x^{2}=8\lambda y^{2}=8\lambda z^{2}$, so
$$192x^{2}=8y^{2}=8z^{2},\qquad\text{that is}\quad y^{2}=z^{2}=24x^{2}.$$
Substituting into the constraint,
$$96x^{2}+96x^{2}+96x^{2}=288x^{2}=36,$$
so $x^{2}=\frac18$, $x=\frac{1}{2\sqrt2}$ and $y=z=\sqrt3$. Therefore
$$V=8\cdot\frac{1}{2\sqrt2}\cdot 3=6\sqrt2.$$

The greatest possible volume is $6\sqrt{2}$.
