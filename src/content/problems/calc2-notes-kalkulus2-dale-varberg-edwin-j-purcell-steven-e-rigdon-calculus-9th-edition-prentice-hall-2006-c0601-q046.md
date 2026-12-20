---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 14
question_label: "11.7 Exercise 14"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q046.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$\mathbf{r}(t) = t\cos t\,\mathbf{i} + t\sin t\,\mathbf{j}, \quad t_1 = 1$$

## Hint

This is a spiral. Compute $\mathbf{v}$ and $\mathbf{a}$ with the product rule and evaluate at $t=1$.

## Solution

$\mathbf{v} = (\cos t-t\sin t,\,\sin t+t\cos t)$ and $\mathbf{a} = (-2\sin t-t\cos t,\,2\cos t-t\sin t)$. At $t_1 = 1$, with $c = \cos 1$ and $s = \sin 1$:

$$\mathbf{v} = (c-s,\,s+c), \quad |\mathbf{v}|^2 = 2, \quad \mathbf{a} = (-2s-c,\,2c-s).$$

Then $x'y''-y'x'' = (c-s)(2c-s) - (s+c)(-2s-c) = 3$, hence

$$\mathbf{T} = \frac{1}{\sqrt{2}}\left((\cos 1-\sin 1)\,\mathbf{i} + (\sin 1+\cos 1)\,\mathbf{j}\right), \qquad \kappa = \frac{3}{2\sqrt{2}} = \frac{3\sqrt{2}}{4}.$$
