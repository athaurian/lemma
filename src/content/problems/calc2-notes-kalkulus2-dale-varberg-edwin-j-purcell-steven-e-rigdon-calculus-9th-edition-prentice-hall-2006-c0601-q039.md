---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 7
question_label: "11.7 Exercise 7"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q039.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$\mathbf{u}(t) = 4t^2\,\mathbf{i} + 4t\,\mathbf{j}, \quad t_1 = \tfrac{1}{2}$$

## Hint

For a plane curve given parametrically, use $\kappa = |x'y''-y'x''|/((x')^2+(y')^2)^{3/2}$.

## Solution

$\mathbf{u}' = (8t,4)$ and $\mathbf{u}'' = (8,0)$. At $t_1 = \tfrac12$: $\mathbf{u}' = (4,4)$ and $\mathbf{u}'' = (8,0)$. Thus

$$\mathbf{T} = \frac{(4,4)}{4\sqrt{2}} = \frac{1}{\sqrt{2}}(\mathbf{i}+\mathbf{j}), \qquad \kappa = \frac{|4\cdot 0 - 4\cdot 8|}{(4\sqrt{2})^3} = \frac{32}{128\sqrt{2}} = \frac{\sqrt{2}}{8}.$$
