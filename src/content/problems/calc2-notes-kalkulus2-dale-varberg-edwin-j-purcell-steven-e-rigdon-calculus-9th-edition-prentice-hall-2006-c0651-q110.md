---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 110
question_label: "12.8 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

10. $f(x,y)=x^{2}+a^{2}-2ax\cos y$; $-\pi<y<\pi$

## Hint

Treat $a$ as a nonzero constant. From $f_y=2ax\sin y=0$ split into the cases $x=0$ and $\sin y=0$, then use $f_x=0$ in each case.

## Solution

Assume $a\ne 0$. Then
$$f_x=2x-2a\cos y,\qquad f_y=2ax\sin y.$$
$f_y=0$ gives either $x=0$ or $\sin y=0$.

- If $\sin y=0$ then $y=0$ on $(-\pi,\pi)$. Then $f_x=0$ forces $x=a$. At $(a,0)$ the second partials are $f_{xx}=2$, $f_{yy}=2a^{2}$ and $f_{xy}=0$, which gives $D=4a^{2}>0$ with $f_{xx}>0$: a **local minimum**, with value $f(a,0)=0$.
- If $x=0$ then $\cos y=0$, which gives $y=\pm\pi/2$. At $(0,\pm\pi/2)$ we have $f_{xx}=2$, $f_{yy}=0$ and $f_{xy}=\pm 2a$, which gives $D=-4a^{2}<0$: **saddle points**, with value $a^{2}$.

If $a=0$, then $f=x^{2}$ and every point $(0,y)$ is a minimum.
