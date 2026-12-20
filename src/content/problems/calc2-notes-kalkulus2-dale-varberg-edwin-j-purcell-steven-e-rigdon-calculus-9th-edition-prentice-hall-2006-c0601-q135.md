---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 36
question_label: "11.8 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 617 / book p. 608)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the triangle in the plane $y = x$ that is above the plane $z = y/2$, below the plane $z = 2y$, and inside the cylinder $x^2+y^2 = 8$. Then find the area of this triangle.

## Hint

In the plane $y=x$ the cylinder gives $x^2 \le 4$ with $y \ge 0$, so $0 \le y \le 2$. The triangle has vertices $(0,0,0)$, $(2,2,1)$ and $(2,2,4)$.

## Solution

In the plane $y = x$, the cylinder is $2y^2 = 8$, so $0 \le y \le 2$ (taking $y \ge 0$ where $z = y/2 \le 2y$). For each $y$ the admissible $z$ satisfy $y/2 \le z \le 2y$, which shrinks to the single point $z=0$ at $y=0$ and is the segment from $z=1$ to $z=4$ at $y=2$. The region is the triangle with vertices

$$(0,0,0), \qquad (2,2,1), \qquad (2,2,4).$$

Two side vectors are $\mathbf{u} = (2,2,1)$ and $\mathbf{w} = (2,2,4)$, so

$$\text{area} = \frac{1}{2}|\mathbf{u}\times\mathbf{w}| = \frac{1}{2}|(6,-6,0)| = \frac{1}{2}\cdot 6\sqrt{2} = 3\sqrt{2}.$$
