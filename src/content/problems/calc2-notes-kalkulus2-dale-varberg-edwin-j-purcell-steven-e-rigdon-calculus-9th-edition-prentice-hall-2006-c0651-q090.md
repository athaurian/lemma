---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 90
question_label: "12.7 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q090.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

20. Find the parametric equations of the line that is tangent to the curve of intersection of the surfaces $x=z^{2}$ and $y=z^{3}$ at $(1,1,1)$ (see Problem 19).

## Hint

Parametrize the intersection curve by $z$, or cross the gradients of $x-z^{2}$ and $y-z^{3}$.

## Solution

On the intersection curve, $z$ itself is a parameter: $x=z^{2}$, $y=z^{3}$, and $z=z$. The tangent direction is therefore
$$\left(\frac{dx}{dz},\frac{dy}{dz},\frac{dz}{dz}\right)=(2z,3z^{2},1),$$
which at $z=1$ is $(2,3,1)$. Hence the tangent line is
$$x=1+2t,\qquad y=1+3t,\qquad z=1+t.$$
As a check, the gradients $(1,0,-2)$ of $x-z^{2}$ and $(0,1,-3)$ of $y-z^{3}$ have cross product $(2,3,1)$, the same direction.