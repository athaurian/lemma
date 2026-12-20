---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.10 Sample Test Problem 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, evaluate each integral.
$$\int_1^2\int_3^x\int_0^{\sqrt{3y}} \frac{y}{y^2+z^2}\,dz\,dy\,dx$$

## Hint

The $z$-integral is $\left[\arctan(z/y)\right]$ from $0$ to $\sqrt{3y}$, which simplifies to $\arctan\sqrt{3/y}$.

## Solution

The inner integral is
$$\int_0^{\sqrt{3y}} \frac{y}{y^2+z^2}\,dz = \left[\arctan\frac{z}{y}\right]_0^{\sqrt{3y}} = \arctan\frac{\sqrt{3y}}{y} = \arctan\sqrt{\frac{3}{y}}.$$
Writing $g(y) = \arctan\sqrt{3/y}$, the remaining integral is $\int_1^2\int_3^x g(y)\,dy\,dx$. Since $x\le 2 < 3$, the inner integral is negative, and reversing the order over the region $1\le x\le 2$, $x\le y\le 3$ gives
$$\int_1^2\int_3^x g(y)\,dy\,dx = -\int_1^2\int_x^3 g(y)\,dy\,dx = -\left[\int_1^2 (y-1)g(y)\,dy + \int_2^3 g(y)\,dy\right].$$
With $g(y) = \arctan\sqrt{3/y}$ and the antiderivative $G(y) = (y+3)\arctan\sqrt{3/y} + \sqrt{3y}$, this evaluates to
$$\boxed{-1.2987397081\ldots}$$
