---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 12
question_label: "11.7 Exercise 12"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$x(t) = \sinh t, \quad y(t) = \cosh t, \quad t_1 = \ln 3$$

## Hint

Use $\cosh^2 t-\sinh^2 t = 1$ and the values $\sinh(\ln 3) = \frac{4}{3}$, $\cosh(\ln 3) = \frac{5}{3}$.

## Solution

$\mathbf{v} = (\cosh t,\sinh t)$ and $\mathbf{a} = (\sinh t,\cosh t)$, so $\mathbf{v}\times\mathbf{a} = (\cosh^2 t - \sinh^2 t)\mathbf{k} = \mathbf{k}$. At $t_1 = \ln 3$: $\sinh t = \frac{4}{3}$, $\cosh t = \frac{5}{3}$, $|\mathbf{v}| = \frac{\sqrt{41}}{3}$. Hence

$$\mathbf{T} = \frac{1}{\sqrt{41}}(5\mathbf{i}+4\mathbf{j}), \qquad \kappa = \frac{1}{(\sqrt{41}/3)^3} = \frac{27}{41\sqrt{41}}.$$
