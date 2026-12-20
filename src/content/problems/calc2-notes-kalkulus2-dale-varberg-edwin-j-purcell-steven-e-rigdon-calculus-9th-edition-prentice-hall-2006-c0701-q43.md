---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q43"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.5 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q43.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$y=1/x$, $y=x$, $y=0$, $x=2$; $\delta(x,y)=x$

## Hint

The region is $0\le x\le 2$ with $0\le y\le x$ for $x\le 1$ and $0\le y\le 1/x$ for $x\ge 1$.

## Solution

The curves enclose $0\le y\le\min(x,1/x)$ for $0\le x\le 2$, so $$m=\int_0^1\int_0^x x\,dy\,dx+\int_1^2\int_0^{1/x}x\,dy\,dx = \int_0^1 x^2\,dx+\int_1^2 1\,dx = \frac{4}{3}$$ $$M_y=\int_0^1 x^3\,dx+\int_1^2 x\,dx = \frac{1}{4}+\frac{3}{2} = \frac{7}{4}, \qquad M_x=\int_0^1\frac{x^3}{2}\,dx+\int_1^2\frac{1}{2x}\,dx = \frac{1}{8}+\frac{\ln 2}{2}$$ $$\bar{x}=\boxed{\frac{21}{16}}, \qquad \bar{y}=\boxed{\frac{3}{32}+\frac{3\ln 2}{8}}$$
