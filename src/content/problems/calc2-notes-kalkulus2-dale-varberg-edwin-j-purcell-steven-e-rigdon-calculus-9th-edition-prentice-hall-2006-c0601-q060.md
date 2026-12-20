---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q060"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 28
question_label: "11.7 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q060.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$x = 3\sin t, \quad y = \cos 3t, \quad z = t, \quad t_1 = \pi/9$$

## Hint

Differentiate each coordinate. At $t = \pi/9$ we have $\sin 3t = \sqrt{3}/2$ and $\cos 3t = 1/2$, while $\cos(\pi/9)$ and $\sin(\pi/9)$ stay exact.

## Solution

Write $c = \cos(\pi/9)$ and $s = \sin(\pi/9)$. Then

$$\mathbf{v} = \left(3c, -\tfrac{3\sqrt{3}}{2}, 1\right), \qquad \mathbf{a} = \left(-3s, -\tfrac{9}{2}, 0\right), \qquad |\mathbf{v}| = \sqrt{9c^2 + \tfrac{31}{4}}.$$

Also

$$\mathbf{v}\times\mathbf{a} = \left(\tfrac{9}{2},\, -3s,\, -\tfrac{27c+9\sqrt{3}\,s}{2}\right),$$

so

$$\mathbf{T} = \frac{\left(3c,\, -\tfrac{3\sqrt{3}}{2},\, 1\right)}{\sqrt{9c^2+\tfrac{31}{4}}}, \qquad \mathbf{B} = \frac{\mathbf{v}\times\mathbf{a}}{|\mathbf{v}\times\mathbf{a}|}, \qquad \mathbf{N} = \mathbf{B}\times\mathbf{T},$$

and

$$\kappa = \frac{\sqrt{\tfrac{81}{4} + 9s^2 + \left(\tfrac{27c+9\sqrt{3}\,s}{2}\right)^2}}{\left(9c^2+\tfrac{31}{4}\right)^{3/2}} \approx 0.2577.$$

Equivalently $\mathbf{N} = \dfrac{\mathbf{a}-a_T\mathbf{T}}{a_N}$ with $a_T = \dfrac{v\cdot a}{|\mathbf{v}|} = \dfrac{\tfrac{27\sqrt{3}}{4}-9cs}{\sqrt{9c^2+\tfrac{31}{4}}}$ and $a_N = \dfrac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|}$.
