---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 33
question_label: "12.5 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Plot the graph of
$$z=x^{2}-y^{2}$$
on $-5\le x\le 5$, $-5\le y\le 5$; also plot its contour map and gradient field, thus illustrating Theorems B and C. Then estimate the $xy$-coordinates of the point where a raindrop landing above the point $(-5,-0.1)$ will leave this surface.

## Hint

The raindrop follows steepest descent, so its path solves $\frac{dx}{dt}=-\frac{\partial z}{\partial x}$, $\frac{dy}{dt}=-\frac{\partial z}{\partial y}$. Here that is $x'=-2x$, $y'=2y$.

## Solution

The graph of $z=x^{2}-y^{2}$ is a hyperbolic paraboloid (saddle). Its contour map consists of hyperbolas $x^{2}-y^{2}=k$, and the gradient field $\nabla z=(2x,-2y)$ is everywhere perpendicular to those level curves, pointing uphill, which illustrates Theorems B and C.

The raindrop follows steepest descent, so
$$\frac{dx}{dt}=-2x,\qquad \frac{dy}{dt}=2y.$$
With $x(0)=-5$, $y(0)=-0.1$,
$$x(t)=-5e^{-2t},\qquad y(t)=-0.1e^{2t}.$$
The domain is the square $-5\le x,y\le 5$. Here $x$ moves inward toward $0$ while $y$ moves downward. The drop leaves when $y=-5$:
$$-0.1e^{2t}=-5 \quad\Longrightarrow\quad e^{2t}=50 \quad\Longrightarrow\quad x=-5e^{-2t}=-\frac{5}{50}=-0.1.$$
Hence the raindrop leaves the surface at approximately $(-0.1,-5)$.
