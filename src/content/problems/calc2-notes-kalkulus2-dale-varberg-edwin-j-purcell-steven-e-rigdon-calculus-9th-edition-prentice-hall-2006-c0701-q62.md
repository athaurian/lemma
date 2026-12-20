---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q62"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.5 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q62.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_{-3}^3\int_0^{9-x^2} k(x^2+y^2)\,dy\,dx$$

## Hint

The integrand is $k(x^2+y^2)$, so $\delta=k(x^2+y^2)$, and $R$ is the region under the parabola $y=9-x^2$.

## Solution

Here $\delta(x,y)=k(x^2+y^2)$ and $R$ is $\{-3\le x\le 3,\ 0\le y\le 9-x^2\}$, symmetric about the $y$-axis, so $\bar{x}=0$. $$m=k\int_{-3}^3\left[x^2(9-x^2)+\frac{(9-x^2)^3}{3}\right]dx = \frac{25596k}{35}$$ $$M_x=k\int_{-3}^3\left[\frac{x^2(9-x^2)^2}{2}+\frac{(9-x^2)^4}{4}\right]dx = \frac{145800k}{35}$$ $$\bar{y}=\frac{M_x}{m}=\boxed{\frac{450}{79}}$$
