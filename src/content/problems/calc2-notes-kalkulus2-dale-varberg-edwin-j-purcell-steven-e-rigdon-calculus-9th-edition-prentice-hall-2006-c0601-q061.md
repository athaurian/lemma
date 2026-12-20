---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 29
question_label: "11.7 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q061.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$x = 7\sin 3t, \quad y = 7\cos 3t, \quad z = 14t, \quad t_1 = \pi/3$$

## Hint

The derivatives of $\sin 3t$ and $\cos 3t$ bring out a factor $3$. Evaluate everything at $t = \pi/3$.

## Solution

At $t_1 = \pi/3$, using $\sin\pi = 0$ and $\cos\pi = -1$:

$$\mathbf{v} = (21\cos 3t, -21\sin 3t, 14) = (-21, 0, 14), \qquad |\mathbf{v}| = 7\sqrt{13},$$

$$\mathbf{a} = (-63\sin 3t, -63\cos 3t, 0) = (0, 63, 0), \qquad \mathbf{v}\times\mathbf{a} = (-882, 0, -1323) = 441(-2, 0, -3).$$

Hence

$$\kappa = \frac{441\sqrt{13}}{(7\sqrt{13})^3} = \frac{9}{91}, \qquad \mathbf{T} = \frac{1}{\sqrt{13}}(-3\mathbf{i}+2\mathbf{k}),$$

$$\mathbf{B} = \frac{1}{\sqrt{13}}(-2\mathbf{i}-3\mathbf{k}), \qquad \mathbf{N} = \mathbf{B}\times\mathbf{T} = \mathbf{j}.$$
