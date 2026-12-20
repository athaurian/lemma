---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q528"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 54
question_label: "7.6 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q528.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

In Problems 51-54, the graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the shaded lamina between y = x and y = c sin(pi x / 2k), whose maximum lies at x = 5](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q528-fig1.svg)

## Hint

Read $k$ from the graph (the maximum is at $x=5$), then solve $M_y/A = 2$.

## Solution

The graph reaches its maximum at $x = 5$, and the maximum of $c\sin\frac{\pi x}{2k}$ occurs at $x = k$, so $k = 5$. The lamina is

$$0\le x\le 5, \qquad x\le y\le c\sin\frac{\pi x}{10}.$$

Its area is

$$A = \int_0^5\left(c\sin\frac{\pi x}{10}-x\right)dx = \frac{10c}{\pi}-\frac{25}{2},$$

and its moment about the $y$-axis is

$$M_y = \int_0^5 x\left(c\sin\frac{\pi x}{10}-x\right)dx = c\cdot\frac{100}{\pi^2}-\frac{125}{3}.$$

Setting $\bar x = M_y/A = 2$,

$$\frac{100c}{\pi^2}-\frac{125}{3} = \frac{20c}{\pi}-25,$$

so

$$c\left(\frac{100}{\pi^2}-\frac{20}{\pi}\right) = \frac{50}{3},$$

and so

$$\boxed{c = \frac{5\pi^2}{6(5-\pi)} \approx 4.425655}$$
