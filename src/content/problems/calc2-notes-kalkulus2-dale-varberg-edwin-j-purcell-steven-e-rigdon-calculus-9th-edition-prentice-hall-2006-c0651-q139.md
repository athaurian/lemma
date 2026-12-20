---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q139"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 139
question_label: "12.8 Exercise 39"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q139.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

39. Suppose that the temperature $T$ on the circular plate $\{(x,y):x^{2}+y^{2}\le 1\}$ is given by $T=2x^{2}+y^{2}-y$. Find the hottest and coldest spots on the plate.

## Hint

Find the interior critical point, then set $x=\cos t$, $y=\sin t$ on the boundary and reduce $T$ to a function of $u=\sin t$.

## Solution

$T_x=4x$ and $T_y=2y-1$, so the only interior critical point is $\left(0,\frac12\right)$, where $T=-\frac14$.

On the boundary $x=\cos t$, $y=\sin t$:
$$T=2\cos^{2}t+\sin^{2}t-\sin t=2-\sin^{2}t-\sin t.$$
With $u=\sin t\in[-1,1]$ this is $2-u^{2}-u$, a downward parabola with vertex at $u=-\frac12$. There
$$T=2-\frac14+\frac12=\frac94,$$
and at $u=1$ it is $0$, at $u=-1$ it is $2$. Comparing with the interior value $-\frac14$:

The **hottest spot is $T=\frac94$** at the boundary points with $\sin t=-\frac12$, $\cos t=\pm\frac{\sqrt3}{2}$, that is $\left(\pm\frac{\sqrt3}{2},-\frac12\right)$, and the **coldest spot is $T=0$**, at $(0,1)$.
