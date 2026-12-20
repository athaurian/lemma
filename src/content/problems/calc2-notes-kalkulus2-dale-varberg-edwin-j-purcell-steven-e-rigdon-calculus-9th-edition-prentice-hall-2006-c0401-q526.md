---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q526"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 52
question_label: "7.6 Exercise 52"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q526.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

In Problems 51-54, the graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the shaded lamina bounded by the y-axis, the line y = x and the line y = c](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q526-fig1.svg)

## Hint

The region is $0\le x\le c$, $x\le y\le c$.

## Solution

The lamina is the triangle with vertices $(0,0)$, $(0,c)$ and $(c,c)$, so

$$A = \frac{c^2}{2}.$$

The moment about the $y$-axis is

$$M_y = \int_0^c x(c-x)\,dx = \frac{c^3}{2}-\frac{c^3}{3} = \frac{c^3}{6}.$$

Hence $\bar x = \frac{M_y}{A} = \frac{c}{3}$, and $\bar x = 2$ gives

$$\boxed{c = 6}$$
