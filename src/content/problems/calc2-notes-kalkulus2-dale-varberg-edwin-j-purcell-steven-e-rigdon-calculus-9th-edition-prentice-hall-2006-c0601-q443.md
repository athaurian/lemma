---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q443"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 15
question_label: "12.4 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q443.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15 and 16, find the equation $w = T(x,y,z)$ of the tangent "hyperplane" at $\mathbf{p}$.

$$f(x,y,z) = 3x^2-2y^2+xz^2, \quad \mathbf{p} = (1,2,-1)$$

## Hint

The tangent hyperplane is $w = f(\mathbf{p})+\nabla f(\mathbf{p})\cdot(\mathbf{r}-\mathbf{p})$.

## Solution

$$\nabla f = \left(6x+z^2,\, -4y,\, 2xz\right), \qquad \nabla f(1,2,-1) = (7,-8,-2), \qquad f(1,2,-1) = -4.$$

Hence

$$w = -4 + 7(x-1) - 8(y-2) - 2(z+1).$$
