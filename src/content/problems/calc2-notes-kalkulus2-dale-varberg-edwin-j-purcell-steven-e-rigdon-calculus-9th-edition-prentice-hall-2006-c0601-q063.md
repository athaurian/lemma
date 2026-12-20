---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q063"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 31
question_label: "11.7 Exercise 31"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q063.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$\mathbf{r}(t) = 3\cosh(t/3)\,\mathbf{i} + t\,\mathbf{j}, \quad t_1 = 1$$

## Hint

$\mathbf{v} = (\sinh(t/3), 1)$ and $|\mathbf{v}| = \cosh(t/3)$. The curve lies in the $xy$-plane.

## Solution

$\mathbf{v} = (\sinh(t/3), 1, 0)$ and $\mathbf{a} = (\tfrac{1}{3}\cosh(t/3), 0, 0)$. At $t_1 = 1$, with $u = 1/3$:

$$|\mathbf{v}| = \cosh u, \qquad \mathbf{v}\times\mathbf{a} = \left(0,0,-\tfrac{1}{3}\cosh u\right), \qquad |\mathbf{v}\times\mathbf{a}| = \tfrac{1}{3}\cosh u.$$

Thus

$$\kappa = \frac{1}{3\cosh^2 u}, \qquad \mathbf{T} = \tanh u\,\mathbf{i} + \operatorname{sech} u\,\mathbf{j},$$

$$\mathbf{N} = \operatorname{sech} u\,\mathbf{i} - \tanh u\,\mathbf{j}, \qquad \mathbf{B} = \mathbf{T}\times\mathbf{N} = -\mathbf{k}.$$
