---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 13
question_label: "11.7 Exercise 13"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q045.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$x(t) = e^{-t}\cos t, \quad y(t) = e^{-t}\sin t, \quad t_1 = 0$$

## Hint

This is a shrinking spiral. Differentiate carefully with the product rule and evaluate at $t=0$.

## Solution

$x' = -e^{-t}(\cos t+\sin t)$, $y' = e^{-t}(\cos t-\sin t)$, so at $t=0$: $\mathbf{v} = (-1,1)$ and $|\mathbf{v}| = \sqrt{2}$. Also $x'' = 2e^{-t}\sin t$ and $y'' = -2e^{-t}\cos t$, so at $t=0$: $\mathbf{a} = (0,-2)$. Then $x'y''-y'x'' = 2$ and

$$\mathbf{T} = \frac{1}{\sqrt{2}}(-\mathbf{i}+\mathbf{j}), \qquad \kappa = \frac{2}{2\sqrt{2}} = \frac{\sqrt{2}}{2}.$$
