---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 144
question_label: "12.8 Exercise 44"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q144.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

44. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=y/(1+x^{2}+y^{2})$; $-5\le x\le 5$, $-5\le y\le 5$; global maximum point and global minimum. Check using calculus.

## Hint

For fixed $y$, the denominator is smallest at $x=0$, so the extrema lie on the $y$-axis. Then maximize $y/(1+y^{2})$ in one variable.

## Solution

$f_x=-\frac{2xy}{(1+x^{2}+y^{2})^{2}}$ and $f_y=\frac{1+x^{2}-y^{2}}{(1+x^{2}+y^{2})^{2}}$.

From $f_x=0$, either $x=0$ or $y=0$. If $y=0$, then $f_y=\frac{1+x^{2}}{(1+x^{2})^{2}}\ne 0$. Hence $x=0$, and $f_y=0$ gives $y^{2}=1$, that is $y=\pm 1$.

The critical points are $(0,1)$ and $(0,-1)$, with $f(0,1)=\frac12$ and $f(0,-1)=-\frac12$. On the boundary of the square $|f|\le\frac{5}{1+25}=\frac{5}{26}<\frac12$, and for all $(x,y)$
$$|f|\le\frac{|y|}{1+y^{2}}\le\frac12.$$
Therefore the **global maximum is $\frac12$** at $(0,1)$ and the **global minimum is $-\frac12$** at $(0,-1)$.
