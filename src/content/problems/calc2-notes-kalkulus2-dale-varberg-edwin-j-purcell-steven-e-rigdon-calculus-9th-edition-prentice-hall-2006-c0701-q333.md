---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 32
question_label: "14.2 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Two circular cylinders of radius $a$ intersect so that their axes meet at right angles. Use a line integral to find the area of the part from one cut off by the other (compare with Problem 14, Section 13.6). See Figure 11.

## Hint

Take the cylinders $x^2+y^2 = a^2$ and $x^2+z^2 = a^2$. On the first, the condition of being inside the second is $|z| \le \sqrt{a^2-x^2}$. Parametrize the first cylinder by $(x,z)$ and use $dS = \dfrac{a}{\sqrt{a^2-x^2}}\,dx\,dz$.

## Solution

Let the cylinders be $x^2+y^2 = a^2$ (axis the $z$-axis) and $x^2+z^2 = a^2$ (axis the $y$-axis). Compute the area of the part of the first inside the second, then note that the half $y \ge 0$ and the half $y \le 0$ give equal contributions.

On $x^2+y^2 = a^2$, take $y = \sqrt{a^2-x^2}$ and parametrize by $(x,z)$. Then
$$dS = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx\,dz = \frac{a}{\sqrt{a^2-x^2}}\,dx\,dz.$$
The condition $x^2+z^2 \le a^2$ gives $|z| \le \sqrt{a^2-x^2}$, so for the half $y \ge 0$,
$$A_{1/2} = \int_{-a}^{a}\int_{-\sqrt{a^2-x^2}}^{\sqrt{a^2-x^2}} \frac{a}{\sqrt{a^2-x^2}}\,dz\,dx = \int_{-a}^{a} 2a\,dx = 4a^2.$$
Thus the part of one cylinder is $8a^2$.
