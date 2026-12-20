---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q201.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

40. Find the value of $c$ for which the line $3x+cy=5$

(a) passes through the point $(3,1)$;

(b) is parallel to the $y$-axis;

(c) is parallel to the line $2x+y=-1$;

(d) has equal $x$- and $y$-intercepts;

(e) is perpendicular to the line $y-2=3(x+3)$.

## Hint

Solve $3x+cy=5$ for $y$ to get the slope $-\frac{3}{c}$ (for $c\neq 0$). A line parallel to the $y$-axis has no $y$ term.

## Solution

For $c\neq 0$, $y=-\frac{3}{c}x+\frac{5}{c}$, so the slope is $-\frac{3}{c}$.

**(a)** Substitute $(3,1)$: $9+c=5$, so $c=-4$.

**(b)** A line parallel to the $y$-axis is vertical, which requires $c=0$ (the line becomes $3x=5$). So $c=0$.

**(c)** $2x+y=-1$ has slope $-2$. Set $-\frac{3}{c}=-2$, so $c=\frac{3}{2}$.

**(d)** The $x$-intercept is $\frac{5}{3}$ and the $y$-intercept is $\frac{5}{c}$. Equality gives $c=3$.

**(e)** $y-2=3(x+3)$ has slope $3$, so the perpendicular slope is $-\frac{1}{3}$. Set $-\frac{3}{c}=-\frac{1}{3}$, so $c=9$.
