---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q44"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.5 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q44.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$y=e^{-x}$, $y=0$, $x=0$, $x=1$; $\delta(x,y)=y^2$

## Hint

The lamina lies under $y=e^{-x}$ on $0\le x\le 1$.

## Solution

$$m=\int_0^1\int_0^{e^{-x}} y^2\,dy\,dx = \frac{1}{3}\int_0^1 e^{-3x}\,dx = \frac{1-e^{-3}}{9}$$ $$M_y=\frac{1}{3}\int_0^1 x e^{-3x}\,dx = \frac{1-4e^{-3}}{27}, \qquad M_x=\frac{1}{4}\int_0^1 e^{-4x}\,dx = \frac{1-e^{-4}}{16}$$ $$\bar{x}=\frac{M_y}{m}=\boxed{\frac{e^3-4}{3(e^3-1)}}, \qquad \bar{y}=\frac{M_x}{m}=\boxed{\frac{9(e^4-1)}{16e(e^3-1)}}$$
