---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q028"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 28
question_label: "11.6 Exercise 28"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q028.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the curve $\mathbf{r}(t) = \sin t\cos t\,\mathbf{i} + \sin^2 t\,\mathbf{j} + \cos t\,\mathbf{k}$, $0 \le t \le 2\pi$.

(a) Show that the curve lies on a sphere centered at the origin.

(b) Where does the tangent line at $t = \pi/6$ intersect the $xy$-plane?

## Hint

Simplify $x^2+y^2+z^2$ using $\sin^2 t + \cos^2 t = 1$. For (b) set the $z$-coordinate of $\mathbf{r}(t_0)+s\,\mathbf{r}'(t_0)$ to zero.

## Solution

(a) With $x = \sin t\cos t$, $y = \sin^2 t$, $z = \cos t$,

$$x^2+y^2+z^2 = \sin^2t\cos^2t + \sin^4t + \cos^2t = \sin^2t(\cos^2t+\sin^2t) + \cos^2t = 1.$$

So the curve lies on the unit sphere centered at the origin.

(b) At $t = \pi/6$,

$$\mathbf{r} = \tfrac{\sqrt{3}}{4}\,\mathbf{i} + \tfrac{1}{4}\,\mathbf{j} + \tfrac{\sqrt{3}}{2}\,\mathbf{k}.$$

Since $\mathbf{r}'(t) = \cos 2t\,\mathbf{i} + \sin 2t\,\mathbf{j} - \sin t\,\mathbf{k}$, at $t = \pi/6$ the direction is $\tfrac{1}{2}\,\mathbf{i} + \tfrac{\sqrt{3}}{2}\,\mathbf{j} - \tfrac{1}{2}\,\mathbf{k}$. Along the tangent line, $z = \tfrac{\sqrt{3}}{2} - \tfrac{s}{2}$, which vanishes at $s = \sqrt{3}$. Then

$$x = \tfrac{\sqrt{3}}{4} + \tfrac{\sqrt{3}}{2} = \tfrac{3\sqrt{3}}{4}, \qquad y = \tfrac{1}{4} + \tfrac{3}{2} = \tfrac{7}{4},$$

so the intersection is $\left(\tfrac{3\sqrt{3}}{4}, \tfrac{7}{4}, 0\right)$.
