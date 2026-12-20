---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 11
question_label: "11.7 Exercise 11"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q043.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$x(t) = 1-t^2, \quad y(t) = 1-t^3, \quad t_1 = 1$$

## Hint

Compute $x'$, $y'$, $x''$, $y''$ and evaluate at $t=1$.

## Solution

$x' = -2t$, $y' = -3t^2$, $x'' = -2$, $y'' = -6t$. At $t_1 = 1$: $(x',y') = (-2,-3)$ and $(x'',y'') = (-2,-6)$. Thus $|\mathbf{v}| = \sqrt{13}$ and

$$\mathbf{T} = \frac{1}{\sqrt{13}}(-2\mathbf{i}-3\mathbf{j}), \qquad \kappa = \frac{|(-2)(-6)-(-3)(-2)|}{13^{3/2}} = \frac{6}{13\sqrt{13}}.$$
