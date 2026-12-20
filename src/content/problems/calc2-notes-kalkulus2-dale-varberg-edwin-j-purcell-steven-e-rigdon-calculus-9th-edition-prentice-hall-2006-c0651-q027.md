---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 27
question_label: "12.5 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Do Problem 26 assuming that $T(x,y)=20-2x^{2}-y^{2}$.

## Hint

Now $\nabla T=(-4x,-2y)$, so the parallel condition is $\frac{x'}{-4x}=\frac{y'}{-2y}$, that is $\frac{x'}{2x}=\frac{y'}{y}$.

## Solution

Here $\nabla T=(-4x,-2y)$. Parallelism of $\mathbf{r}'$ and $\nabla T$ gives
$$\frac{x'}{-4x}=\frac{y'}{-2y}\quad\Longrightarrow\quad \frac{x'}{2x}=\frac{y'}{y}.$$
Separating and integrating,
$$\frac{1}{2}\ln|x|=\ln|y|+C \quad\Longrightarrow\quad |x|=K y^{2}.$$
The initial conditions $x(0)=-2$, $y(0)=1$ give $K=2$, so the path is
$$x=-2y^{2},$$
the left-opening parabola through $(-2,1)$ with vertex at the origin.

Explicitly $x(t)=-2e^{-4t}$, $y(t)=e^{-2t}$, so the particle moves along $x=-2y^{2}$ toward the origin, where the temperature reaches its maximum value $20$.
