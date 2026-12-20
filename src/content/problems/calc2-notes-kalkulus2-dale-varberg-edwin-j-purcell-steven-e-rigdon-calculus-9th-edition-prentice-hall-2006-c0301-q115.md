---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q115.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$x = y^2 - 3y - 4$, $x = -y$

## Hint

Slicing horizontally is natural here: the parabola $x = y^2 - 3y - 4$ opens to the right and the line $x = -y$ is on its right. Integrate with respect to $y$ from $1 - \sqrt{5}$ to $1 + \sqrt{5}$.

## Solution

Set $y^2 - 3y - 4 = -y$, so $y^2 - 2y - 4 = 0$ and $y = 1 \pm \sqrt{5}$. The width of the region at height $y$ is

$$w(y) = -y - (y^2 - 3y - 4) = -y^2 + 2y + 4 = 5 - (y - 1)^2.$$

The area is

$$A = \int_{1-\sqrt{5}}^{1+\sqrt{5}} \left(5 - (y-1)^2\right)dy = \frac{(2\sqrt{5})^3}{6} = \frac{20\sqrt{5}}{3}.$$

The moment about the $x$-axis is

$$M_x = \int_{1-\sqrt{5}}^{1+\sqrt{5}} y\left(-y^2 + 2y + 4\right)dy = \left[-\frac{y^4}{4} + \frac{2y^3}{3} + 2y^2\right]_{1-\sqrt{5}}^{1+\sqrt{5}}.$$

Because the integrand is $y\,w(y)$ with $w$ symmetric about $y = 1$, writing $y = 1 + u$ gives

$$M_x = \int_{-\sqrt{5}}^{\sqrt{5}} (1 + u)(5 - u^2)\,du = \int_{-\sqrt{5}}^{\sqrt{5}} (5 - u^2)\,du + \int_{-\sqrt{5}}^{\sqrt{5}} u(5 - u^2)\,du = \frac{20\sqrt{5}}{3} + 0 = A.$$

Hence $\bar{y} = 1$. For the moment about the $y$-axis,

$$M_y = \int \frac{(y^2 - 3y - 4) + (-y)}{2}\,w(y)\,dy.$$

With $y = 1 + u$ we have $w = 5 - u^2$ and $y^2 - 4y - 4 = (1+u)^2 - 4(1+u) - 4 = u^2 - 2u - 7$, so

$$M_y = \frac{1}{2}\int_{-\sqrt{5}}^{\sqrt{5}} (u^2 - 2u - 7)(5 - u^2)\,du = \frac{1}{2}\int_{-\sqrt{5}}^{\sqrt{5}} \left(-u^4 + 2u^3 + 12u^2 - 10u - 35\right)du.$$

Only the even terms survive:

$$M_y = \frac{1}{2}\cdot 2\int_0^{\sqrt{5}} \left(-u^4 + 12u^2 - 35\right)du = \left[-\frac{u^5}{5} + 4u^3 - 35u\right]_0^{\sqrt{5}} = -5\sqrt{5} + 20\sqrt{5} - 35\sqrt{5} = -20\sqrt{5}.$$

Therefore

$$\bar{x} = \frac{-20\sqrt{5}}{20\sqrt{5}/3} = -3.$$

$$\boxed{(\bar{x}, \bar{y}) = (-3, 1)}$$
