---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q152"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 48
question_label: "13.7 Exercise 48"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q152.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give a reasonable definition for the marginal PDF for $Y$ and use it to calculate the marginal PDF for $Y$ in Problem 44.

## Hint

For a joint density of $(X,Y,Z)$, fix $y$ and integrate over all possible $x$ and $z$. In Problem 44 the region is $0 \le x \le y$, $0 \le z \le 2$.

## Solution

A reasonable definition is

$$f_Y(y) = \int\int f(x,y,z)\,dx\,dz,$$

where for the given $y$ the inner integrals run over the smallest and largest possible values of $x$ and of $z$, respectively. This is the density obtained by averaging the joint density over everything except $y$, and it satisfies $\int f_Y(y)\,dy = 1$ and $P(c < Y < d) = \int_c^d f_Y(y)\,dy$.

In Problem 44, $f(x,y,z) = \frac{1}{64}xy$ for $0 \le x \le y$, $0 \le y \le 4$, $0 \le z \le 2$. For a given $y \in [0,4]$, $x$ runs from $0$ to $y$ and $z$ from $0$ to $2$:

$$f_Y(y) = \int_0^2\int_0^y \frac{1}{64}xy\,dx\,dz = 2\cdot\frac{1}{64}\cdot y\cdot\frac{y^2}{2} = \frac{y^3}{64}, \qquad 0 \le y \le 4.$$

As a check, $\int_0^4 \frac{y^3}{64}\,dy = \frac{256}{256} = 1$.
