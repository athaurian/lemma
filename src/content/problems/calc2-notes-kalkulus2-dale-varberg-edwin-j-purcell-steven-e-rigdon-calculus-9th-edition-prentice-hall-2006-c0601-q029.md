---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 29
question_label: "11.6 Exercise 29"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q029.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the curve $\mathbf{r}(t) = 2t\,\mathbf{i} + t^2\,\mathbf{j} + (1-t^2)\,\mathbf{k}$.

(a) Show that this curve lies on a plane and find the equation of this plane.

(b) Where does the tangent line at $t = 2$ intersect the $xy$-plane?

## Hint

For (a) notice that $y+z$ is constant. For (b) the tangent line is $\mathbf{r}(2)+s\,\mathbf{r}'(2)$. Set $z=0$.

## Solution

(a) Since $y+z = t^2 + (1-t^2) = 1$, the curve lies in the plane

$$y+z = 1.$$

(b) At $t=2$, $\mathbf{r}(2) = (4,4,-3)$ and $\mathbf{r}'(t) = (2,2t,-2t)$ gives $\mathbf{r}'(2) = (2,4,-4)$. Along the tangent line, $z = -3-4s$, which vanishes at $s = -\tfrac{3}{4}$. Then

$$x = 4 + 2\left(-\tfrac{3}{4}\right) = \tfrac{5}{2}, \qquad y = 4 + 4\left(-\tfrac{3}{4}\right) = 1,$$

so the intersection is $\left(\tfrac{5}{2},1,0\right)$.
