---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 34
question_label: "12.5 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Follow the directions of Problem 33 for
$$z=x-\frac{x^{3}}{9}-y^{2}.$$

## Hint

Steepest descent solves $x'=-\left(1-\frac{x^{2}}{3}\right)=\frac{x^{2}}{3}-1$ and $y'=2y$, with the same starting point $(-5,-0.1)$ and the same square domain.

## Solution

The graph is a cubic surface. Its contour map is given by $x-\frac{x^{3}}{9}-y^{2}=k$ and the gradient field is
$$\nabla z=\left(1-\frac{x^{2}}{3},\ -2y\right).$$

The raindrop follows steepest descent:
$$\frac{dx}{dt}=\frac{x^{2}}{3}-1,\qquad \frac{dy}{dt}=2y,$$
with $x(0)=-5$, $y(0)=-0.1$. The $y$-equation gives $y(t)=-0.1e^{2t}$, exactly as in Problem 33, so the drop reaches $y=-5$ at $t=\frac{1}{2}\ln 50\approx 1.956$.

For $x$, separate variables: $\dfrac{3\,dx}{x^{2}-3}=dt$, so
$$\frac{1}{2\sqrt{3}}\ln\left|\frac{x-\sqrt{3}}{x+\sqrt{3}}\right|=\frac{t}{3}+C.$$
Starting from $x=-5$ and integrating numerically to $t\approx 1.956$ gives $x\approx -1.92$. Hence the raindrop leaves the surface at approximately $(-1.9,-5)$.
