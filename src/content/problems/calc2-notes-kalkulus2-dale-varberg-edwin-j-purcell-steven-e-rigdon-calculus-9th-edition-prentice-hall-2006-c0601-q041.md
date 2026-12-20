---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q041"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 9
question_label: "11.7 Exercise 9"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q041.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$\mathbf{z}(t) = 3\cos t\,\mathbf{i} + 4\sin t\,\mathbf{j}, \quad t_1 = \pi/4$$

## Hint

This is an ellipse. Evaluate $\mathbf{z}'$ and $\mathbf{z}''$ at $t=\pi/4$ and use the parametric curvature formula.

## Solution

$\mathbf{z}' = (-3\sin t,4\cos t)$ and $\mathbf{z}'' = (-3\cos t,-4\sin t)$. At $t_1 = \pi/4$ both equal $\frac{1}{\sqrt{2}}(-3,4)$ and $\frac{1}{\sqrt{2}}(-3,-4)$, so $|\mathbf{z}'| = \frac{5}{\sqrt{2}}$ and

$$\mathbf{T} = \frac{1}{5}(-3\mathbf{i}+4\mathbf{j}).$$

Also $x'y''-y'x'' = \frac{1}{2}[(-3)(-4) - 4(-3)] = 12$, hence

$$\kappa = \frac{12}{(5/\sqrt{2})^3} = \frac{24\sqrt{2}}{125}.$$
