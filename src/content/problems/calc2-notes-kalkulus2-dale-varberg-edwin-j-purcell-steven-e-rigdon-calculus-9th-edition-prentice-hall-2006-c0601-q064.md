---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q064"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 32
question_label: "11.7 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q064.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$\mathbf{r}(t) = e^{7t}\cos 2t\,\mathbf{i} + e^{7t}\sin 2t\,\mathbf{j} + e^{7t}\,\mathbf{k}, \quad t_1 = \pi/3$$

## Hint

Write $\mathbf{r} = e^{7t}\mathbf{c}(t)$ with $\mathbf{c} = (\cos 2t,\sin 2t,1)$ and use $\mathbf{v} = e^{7t}(7\mathbf{c}+\mathbf{c}')$.

## Solution

Let $\mathbf{c} = (\cos 2t, \sin 2t, 1)$. Then $\mathbf{v} = e^{7t}(7\mathbf{c}+\mathbf{c}')$ and $\mathbf{a} = e^{7t}(49\mathbf{c}+14\mathbf{c}'+\mathbf{c}'')$. At $t = \pi/3$, where $\cos 2t = -\tfrac{1}{2}$ and $\sin 2t = \tfrac{\sqrt{3}}{2}$:

$$\mathbf{v} = e^{7\pi/3}\left(-\tfrac{7}{2}-\sqrt{3},\quad \tfrac{7\sqrt{3}}{2}-1,\quad 7\right), \qquad |\mathbf{v}| = e^{7\pi/3}\sqrt{102}.$$

Moreover $\mathbf{v}\times\mathbf{a} = e^{14\pi/3}\left(49+14\sqrt{3},\, 14-49\sqrt{3},\, 106\right)$ with magnitude $e^{14\pi/3}\sqrt{21624} = e^{14\pi/3}\cdot 2\sqrt{5406}$, so

$$\mathbf{T} = \frac{1}{\sqrt{102}}\left(-\tfrac{7}{2}-\sqrt{3},\quad \tfrac{7\sqrt{3}}{2}-1,\quad 7\right), \qquad \mathbf{B} = \frac{\left(49+14\sqrt{3},\, 14-49\sqrt{3},\, 106\right)}{\sqrt{21624}},$$

$$\kappa = \frac{\sqrt{21624}}{102\sqrt{102}\,e^{7\pi/3}} = \frac{\sqrt{53}}{51\,e^{7\pi/3}}.$$

For the normal vector, $\mathbf{N} = \dfrac{\mathbf{a}-a_T\mathbf{T}}{a_N}$ with $a_T = 7\sqrt{102}\,e^{7\pi/3}$ and $a_N = 2\sqrt{53}\,e^{7\pi/3}$. Since $\mathbf{a} - a_T\mathbf{T} = e^{7\pi/3}(7\mathbf{c}'+\mathbf{c}'')\big|_{t=\pi/3} = e^{7\pi/3}\left(2-7\sqrt{3},\, -7-2\sqrt{3},\, 0\right)$,

$$\mathbf{N} = \frac{1}{2\sqrt{53}}\left((2-7\sqrt{3})\,\mathbf{i} - (7+2\sqrt{3})\,\mathbf{j}\right).$$
