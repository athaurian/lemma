---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q61"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "13.5 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q61.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_0^1\int_x^1 ky\,dy\,dx$$

## Hint

The integrand $ky$ means $\delta(x,y)=ky$, and the region is $0\le x\le y\le 1$.

## Solution

Here $\delta(x,y)=ky$ and $R$ is the triangle $0\le x\le 1$, $x\le y\le 1$. $$m=\int_0^1\int_x^1 ky\,dy\,dx = \frac{k}{2}\int_0^1(1-x^2)\,dx = \frac{k}{3}$$ $$M_y=\int_0^1\int_x^1 kxy\,dy\,dx = \frac{k}{2}\int_0^1 x(1-x^2)\,dx = \frac{k}{8}, \qquad M_x=\int_0^1\int_x^1 ky^2\,dy\,dx = \frac{k}{3}\int_0^1(1-x^3)\,dx = \frac{k}{4}$$ $$(\bar{x},\bar{y})=\boxed{\left(\frac{3}{8},\frac{3}{4}\right)}$$
