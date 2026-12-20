---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps101"
question_number: 30
question_label: "10.1 Exercise 30"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Any line segment through the focus of a parabola, with end points on the parabola, is a focal chord. Prove that the tangent lines to a parabola at the end points of any focal chord intersect on the directrix.

## Hint

Write the parabola as $y^2 = 4px$, parametrize a focal chord by its slope, and use $y_1y_2 = -4p^2$ for its end points.

## Solution

Let the parabola be $y^2 = 4px$, with focus $F(p, 0)$ and directrix $x = -p$. A focal chord through $F$ with slope $m$ has equation $y = m(x - p)$, or $x = \frac{y}{m} + p$.

Substitute into $y^2 = 4px$: $y^2 = 4p\left(\frac{y}{m} + p\right)$, so $y^2 - \frac{4p}{m}y - 4p^2 = 0$. If $P_1(x_1, y_1)$ and $P_2(x_2, y_2)$ are the end points, then by Vieta's formulas $y_1y_2 = -4p^2$.

The tangent at $(x_i, y_i)$ to $y^2 = 4px$ is $y_i y = 2p(x + x_i)$. Subtract the two tangent equations for $i = 1, 2$:
$$(y_1 - y_2)y = 2p(x_1 - x_2) = 2p \cdot \frac{y_1^2 - y_2^2}{4p} = \frac{(y_1 - y_2)(y_1 + y_2)}{2},$$
so $y = \frac{y_1 + y_2}{2}$. Substituting back into the first tangent equation, and using $x_1 = \frac{y_1^2}{4p}$,
$$x = \frac{y_1 y - 2p x_1}{2p} = \frac{\frac{y_1(y_1 + y_2)}{2} - \frac{y_1^2}{2}}{2p} = \frac{y_1 y_2}{4p} = \frac{-4p^2}{4p} = -p.$$
The intersection point has $x = -p$, so it lies on the directrix.
