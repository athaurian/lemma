---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 59
question_label: "10.2 Exercise 59"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Find the dimensions of the rectangle having the greatest possible area that can be inscribed in the ellipse $b^2x^2 + a^2y^2 = a^2b^2$. Assume that the sides of the rectangle are parallel to the axes of the ellipse.

## Hint

A corner $(x, y)$ of the rectangle satisfies $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ and the area is $4xy$. Maximize using the inequality $\frac{x^2}{a^2} + \frac{y^2}{b^2} \ge 2\sqrt{\frac{x^2y^2}{a^2b^2}}$.

## Solution

By symmetry, if $(x,y)$ is the first-quadrant corner, the rectangle has side lengths $2x$ and $2y$ and area

$$A = 4xy, \qquad \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1.$$

From AM-GM applied to the two positive numbers $\frac{x^2}{a^2}$ and $\frac{y^2}{b^2}$:

$$1 = \frac{x^2}{a^2} + \frac{y^2}{b^2} \ge 2\sqrt{\frac{x^2y^2}{a^2b^2}} = \frac{2xy}{ab} \implies xy \le \frac{ab}{2} \implies A \le 2ab.$$

Equality is attained when $\frac{x^2}{a^2} = \frac{y^2}{b^2} = \frac{1}{2}$, that is $x = \frac{a}{\sqrt{2}}$ and $y = \frac{b}{\sqrt{2}}$. The optimal rectangle has dimensions

$$2x = a\sqrt{2}, \qquad 2y = b\sqrt{2}$$

and maximum area $2ab$.
