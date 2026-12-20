---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q525"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 51
question_label: "7.6 Exercise 51"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q525.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

In Problems 51-54, the graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the shaded lamina bounded by the y-axis, the line y = 8 - x and the line y = cx](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q525-fig1.svg)

## Hint

Write the region as $0\le x\le \frac{8}{c+1}$, $cx\le y\le 8-x$, and compute $\bar x = M_y/A$.

## Solution

The two lines meet where $cx = 8-x$, that is at $x = \frac{8}{c+1}$, $y = \frac{8c}{c+1}$. The lamina is the triangle with vertices $(0,0)$, $(0,8)$ and $\left(\frac{8}{c+1},\frac{8c}{c+1}\right)$, so its area is

$$A = \frac12\cdot 8\cdot\frac{8}{c+1} = \frac{32}{c+1}.$$

The moment about the $y$-axis is

$$M_y = \int_0^{\frac{8}{c+1}} x\Big[(8-x)-cx\Big]dx = \int_0^{\frac{8}{c+1}}\Big(8x-(1+c)x^2\Big)dx = \frac{256}{3(1+c)^2}.$$

Hence

$$\bar x = \frac{M_y}{A} = \frac{8}{3(1+c)}.$$

Setting $\bar x = 2$ gives $1+c = \frac43$, so

$$\boxed{c = \frac13}$$
