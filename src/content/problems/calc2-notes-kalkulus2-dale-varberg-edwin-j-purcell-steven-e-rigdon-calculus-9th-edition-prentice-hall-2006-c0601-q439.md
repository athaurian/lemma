---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q439"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 11
question_label: "12.4 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q439.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the gradient vector of the given function at the given point $\mathbf{p}$. Then find the equation of the tangent plane at $\mathbf{p}$ (see Example 1).

$$f(x,y) = x^2y-xy^2, \quad \mathbf{p} = (-2,3)$$

## Hint

The tangent plane at $\mathbf{p}$ is $z = f(\mathbf{p})+\nabla f(\mathbf{p})\cdot(x-x_0,y-y_0)$.

## Solution

$$\nabla f = \left(2xy-y^2,\, x^2-2xy\right), \qquad \nabla f(-2,3) = (-21,16).$$

With $f(-2,3) = 30$, the tangent plane is

$$z = 30 - 21(x+2) + 16(y-3).$$
