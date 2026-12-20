---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q527"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 53
question_label: "7.6 Exercise 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q527.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

In Problems 51-54, the graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the shaded lamina under y = 6e^{-x/3} from x = 0 to x = c](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q527-fig1.svg)

## Hint

Compute $A = \int_0^c 6e^{-x/3}dx$ and $M_y = \int_0^c 6xe^{-x/3}dx$, then solve $M_y/A = 2$.

## Solution

The area is

$$A = \int_0^c 6e^{-x/3}\,dx = 18\left(1-e^{-c/3}\right),$$

and, integrating by parts,

$$M_y = \int_0^c 6xe^{-x/3}\,dx = 54-e^{-c/3}(18c+54).$$

Setting $\bar x = M_y/A = 2$,

$$54-e^{-c/3}(18c+54) = 36\left(1-e^{-c/3}\right),$$

which simplifies to $18 = 18(c+1)e^{-c/3}$, that is

$$e^{c/3} = c+1.$$

This transcendental equation has the numerical solution

$$\boxed{c \approx 5.711441}$$
