---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "13.9 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the transformation $x = u + u/(u^2 + v^2)$, $y = v - v/(u^2 + v^2)$, sketch the $u$-curves and $v$-curves for the grid $\{(u,v): (u = -2,-1,0,1,2 \text{ and } 1 \le v \le 3) \text{ or } (v = 1,2,3 \text{ and } -2 \le u \le 2)\}$.

## Hint

Write the map as $(x,y) = (u,v) + \frac{1}{u^2+v^2}(u,-v)$ and evaluate sample points for each fixed value.

## Solution

Write the transformation as

$$(x,y) = (u,v) + \frac{1}{u^2+v^2}(u,-v).$$

The correction term points along $(u,-v)$ with length $\frac{1}{\sqrt{u^2+v^2}}$, so it is large near the origin and small far away. Sample points illustrate each curve.

**$u$-curves** ($u$ fixed, $1 \le v \le 3$): for $u = 2$ the points are $(2 + \frac{2}{4+v^2}, v - \frac{v}{4+v^2})$, for example $(2.4, 0.8)$ at $v = 1$, $(2.28, 1.83)$ at $v = 2$, and $(2.2, 2.75)$ at $v = 3$. The curve starts above the line $x = 2$, bends down toward it, and approaches $(2, v)$ as $v$ grows. For $u = -2$ the same picture is reflected: the curve lies below the line $x = -2$ and approaches it. For $u = 0$ we get $(0, v - \frac{v}{v^2}) = (0, v - \frac{1}{v})$, a curve on the $y$-axis, from $(0,0)$ at $v = 1$ to $(0, \frac{8}{3})$ at $v = 3$. For $u = \pm 1$ the corrections are smaller.

**$v$-curves** ($v$ fixed, $-2 \le u \le 2$): for $v = 1$ the points are $(u + \frac{u}{u^2+1}, 1 - \frac{1}{u^2+1})$. This curve is arch-shaped. It lies below $y = 1$ and passes through the origin. It is symmetric in $u$. For larger $v$ the arches are flatter and lie closer to $y = v$.

Near the origin both families are strongly distorted (the correction is unbounded as $(u,v) \to (0,0)$), while far out the grid resembles the ordinary rectangular grid.
