---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q45"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "13.5 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q45.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$y=e^x$, $y=0$, $x=0$, $x=1$; $\delta(x,y)=2-x+y$

## Hint

The lamina lies under $y=e^x$ on $0\le x\le 1$. Expand the inner integrand before integrating.

## Solution

$$m=\int_0^1\int_0^{e^x}(2-x+y)\,dy\,dx = \int_0^1\left[(2-x)e^x+\frac{e^{2x}}{2}\right]dx = \frac{e^2+8e-13}{4}$$ Using $\int(2-x)e^x\,dx=(3-x)e^x$ and $\int xe^{2x}dx=\frac{2x-1}{4}e^{2x}$, $$M_y=\int_0^1\left[x(2-x)e^x+\frac{xe^{2x}}{2}\right]dx = \frac{e^2-8e+33}{8}$$ $$M_x=\int_0^1\left[\frac{(2-x)e^{2x}}{2}+\frac{e^{3x}}{3}\right]dx = \frac{8e^3+27e^2-53}{72}$$ $$\bar{x}=\boxed{\frac{e^2-8e+33}{2(e^2+8e-13)}}, \qquad \bar{y}=\boxed{\frac{8e^3+27e^2-53}{18(e^2+8e-13)}}$$
