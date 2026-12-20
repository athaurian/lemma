---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 121
question_label: "12.8 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q121.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

21. Find the three-dimensional vector with length 9, the sum of whose components is a maximum.

## Hint

The sum of the components is $\mathbf{v}\cdot(1,1,1)$. The dot product is largest when $\mathbf{v}$ is parallel to $(1,1,1)$.

## Solution

Maximize $S=x+y+z$ subject to $x^{2}+y^{2}+z^{2}=81$. Lagrange's equations $1=2\lambda x$, $1=2\lambda y$, $1=2\lambda z$ give $x=y=z$. The constraint then gives $3x^{2}=81$, so $x=y=z=3\sqrt3$.

The vector is
$$\mathbf{v}=(3\sqrt3,\ 3\sqrt3,\ 3\sqrt3),$$
and the maximum sum of components is $9\sqrt3$. By the Cauchy-Schwarz inequality $x+y+z\le\sqrt3\,\sqrt{x^{2}+y^{2}+z^{2}}=9\sqrt3$, so this is indeed the maximum.
