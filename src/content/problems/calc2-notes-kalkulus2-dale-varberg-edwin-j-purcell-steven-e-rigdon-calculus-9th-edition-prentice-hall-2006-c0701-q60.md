---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q60"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.5 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q60.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_0^2\int_0^x k\,dy\,dx$$

## Hint

Since $dA=dy\,dx$, read $\delta$ off the integrand: $\delta=k$. The region is the triangle $0\le y\le x\le 2$.

## Solution

Here $\delta(x,y)=k$ and $R$ is the triangle $0\le x\le 2$, $0\le y\le x$. $$m=\int_0^2\int_0^x k\,dy\,dx = 2k, \qquad M_y=\int_0^2\int_0^x kx\,dy\,dx = \frac{8k}{3}, \qquad M_x=\int_0^2\int_0^x ky\,dy\,dx = \frac{4k}{3}$$ $$(\bar{x},\bar{y})=\boxed{\left(\frac{4}{3},\frac{2}{3}\right)}$$
