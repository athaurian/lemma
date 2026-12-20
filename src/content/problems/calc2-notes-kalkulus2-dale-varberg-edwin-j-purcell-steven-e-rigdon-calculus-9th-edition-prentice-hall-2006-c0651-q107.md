---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 107
question_label: "12.8 Exercise 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

7. $f(x,y)=xy+\dfrac{2}{x}+\dfrac{4}{y}$

## Hint

The equations $y=2/x^{2}$ and $x=4/y^{2}$ combine to $x^{4}=x$. Remember $x\ne 0$ and $y\ne 0$ for the domain.

## Solution

$f_x=y-\dfrac{2}{x^{2}}$ and $f_y=x-\dfrac{4}{y^{2}}$. Setting both to zero gives $y=\dfrac{2}{x^{2}}$ and $x=\dfrac{4}{y^{2}}$, so
$$x=\frac{4}{(2/x^{2})^{2}}=x^{4},$$
so $x=1$ (as $x\ne 0$) and $y=2$. The critical point is $(1,2)$.

The second partials are $f_{xx}=\dfrac{4}{x^{3}}, f_{yy}=\dfrac{8}{y^{3}}, f_{xy}=1$. At $(1,2)$:
$$D=4\cdot 1-1=3>0,\qquad f_{xx}=4>0,$$
so $(1,2)$ is a **local minimum**, with value $f(1,2)=2+2+2=6$.
