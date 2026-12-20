---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 103
question_label: "12.8 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q103.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

3. $f(x,y)=2x^{4}-x^{2}+3y^{2}$

## Hint

Factor $f_x$ to get three critical points, then test each one separately since $D$ depends on $x$.

## Solution

$f_x=8x^{3}-2x=2x(4x^{2}-1)$ and $f_y=6y$. Thus $x=0$ or $x=\pm\tfrac12$, and $y=0$, giving the critical points $(0,0)$, $(\tfrac12,0)$ and $(-\tfrac12,0)$.

The second partials are $f_{xx}=24x^{2}-2$, $f_{yy}=6$, $f_{xy}=0$, so
$$D=6(24x^{2}-2).$$

- At $(0,0)$: $D=-12<0$, so $(0,0)$ is a **saddle point**.
- At $(\pm\tfrac12,0)$: $24x^{2}-2=4$, so $D=24>0$ and $f_{xx}=4>0$. Both points give a **local minimum**, with value $f(\pm\tfrac12,0)=\frac{2}{16}-\frac14=-\frac18$.
