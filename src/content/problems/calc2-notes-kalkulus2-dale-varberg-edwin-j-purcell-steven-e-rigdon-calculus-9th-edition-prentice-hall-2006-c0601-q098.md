---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 66
question_label: "11.7 Exercise 66"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the curve

$$y = \begin{cases} 0 & \text{if } x \le 0 \\ x^3 & \text{if } x > 0 \end{cases}$$

has continuous first derivatives and curvature at all points.

## Hint

Check the one-sided limits of $y'$, $y''$ and of $\kappa = |y''|/(1+y'^2)^{3/2}$ at $x=0$.

## Solution

For $x < 0$, $y' = 0$ and $y'' = 0$. For $x > 0$, $y' = 3x^2$ and $y'' = 6x$. As $x \to 0^+$, $y' \to 0$ and $y'' \to 0$, matching the values at $x \le 0$, so $y'$ and $y''$ are continuous everywhere (with $y'(0) = y''(0) = 0$).

The curvature is

$$\kappa(x) = \frac{|y''|}{(1+y'^2)^{3/2}} = \begin{cases} 0 & x \le 0 \\ \dfrac{6x}{(1+9x^4)^{3/2}} & x > 0 \end{cases}$$

Both pieces are continuous, and as $x \to 0^+$ the second tends to $0$, the value on the first piece. Hence the curvature is continuous at all points.
