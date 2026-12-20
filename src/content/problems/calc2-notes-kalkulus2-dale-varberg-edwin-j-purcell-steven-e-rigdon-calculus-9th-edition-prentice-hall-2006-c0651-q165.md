---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q165"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 165
question_label: "12.9 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q165.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

11. Find the maximum volume of a closed rectangular box with faces parallel to the coordinate planes inscribed in the ellipsoid
$$\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}}+\frac{z^{2}}{c^{2}}=1.$$

## Hint

For a vertex $(x,y,z)$ in the first octant, $V=8xyz$. Apply Lagrange multipliers with the ellipsoid constraint.

## Solution

By symmetry take the vertex $(x,y,z)$ with $x,y,z>0$, so $V=8xyz$ and
$$g=\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}}+\frac{z^{2}}{c^{2}}-1=0.$$
From $\nabla V=\lambda\nabla g$:
$$8yz=\frac{2\lambda x}{a^{2}},\qquad 8xz=\frac{2\lambda y}{b^{2}},\qquad 8xy=\frac{2\lambda z}{c^{2}}.$$
Multiplying by $x$, $y$, $z$ respectively,
$$8xyz=2\lambda\frac{x^{2}}{a^{2}}=2\lambda\frac{y^{2}}{b^{2}}=2\lambda\frac{z^{2}}{c^{2}}.$$
Hence $\frac{x^{2}}{a^{2}}=\frac{y^{2}}{b^{2}}=\frac{z^{2}}{c^{2}}=\frac13$, so $x=\frac{a}{\sqrt3}$, $y=\frac{b}{\sqrt3}$, $z=\frac{c}{\sqrt3}$, and
$$V=8\cdot\frac{a}{\sqrt3}\cdot\frac{b}{\sqrt3}\cdot\frac{c}{\sqrt3}=\frac{8abc}{3\sqrt3}.$$
