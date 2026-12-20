---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q40"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.5 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$x=0$, $x=4$, $y=0$, $y=3$; $\delta(x,y)=y+1$

## Hint

The region is the rectangle $0\le x\le 4$, $0\le y\le 3$. Compute $m=\iint\delta\,dA$, $M_y=\iint x\delta\,dA$, $M_x=\iint y\delta\,dA$.

## Solution

$$m=\int_0^4\int_0^3(y+1)\,dy\,dx = 4\cdot\frac{15}{2}=30$$ $$M_y=\int_0^4\int_0^3 x(y+1)\,dy\,dx = \frac{15}{2}\cdot 8 = 60, \qquad M_x=\int_0^4\int_0^3 y(y+1)\,dy\,dx = 4\cdot\frac{27}{2}=54$$ $$\bar{x}=\frac{M_y}{m}=2, \qquad \bar{y}=\frac{M_x}{m}=\boxed{\frac{9}{5}}$$
