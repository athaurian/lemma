---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q026"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 26
question_label: "12.5 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q026.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

If the temperature of a plate at the point $(x,y)$ is $T(x,y)=10+x^{2}-y^{2}$, find the path a heat-seeking particle (which always moves in the direction of greatest increase in temperature) would follow if it starts at $(-2,1)$. Hint: The particle moves in the direction of the gradient
$$\nabla T=2x\mathbf{i}-2y\mathbf{j}.$$
We may write the path in parametric form as
$$\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$$
and we want $x(0)=-2$ and $y(0)=1$. To move in the required direction means that $\mathbf{r}'(t)$ should be parallel to $\nabla T$. This will be satisfied if
$$\frac{x'(t)}{2x(t)}=-\frac{y'(t)}{2y(t)}$$
together with the conditions $x(0)=-2$ and $y(0)=1$. Now solve this differential equation and evaluate the arbitrary constant of integration.

## Hint

Separate variables in $\frac{x'}{2x}=-\frac{y'}{2y}$ and integrate to get a relation between $x$ and $y$.

## Solution

The condition $\frac{x'}{2x}=-\frac{y'}{2y}$ separates as
$$\frac{x'}{x}=-\frac{y'}{y}.$$
Integrating with respect to $t$,
$$\ln|x|=-\ln|y|+C \quad\Longrightarrow\quad xy=K.$$
The initial conditions $x(0)=-2$, $y(0)=1$ give $K=-2$. Hence the path is the branch of the hyperbola
$$xy=-2 \quad\Longrightarrow\quad y=-\frac{2}{x}.$$

More explicitly, taking $x'=2x$ and $y'=-2y$ gives $x(t)=-2e^{2t}$ and $y(t)=e^{-2t}$, so the particle moves from $(-2,1)$ toward $x\to-\infty$, $y\to 0^{+}$, along $xy=-2$, where the temperature $10+x^{2}-y^{2}$ increases without bound.
