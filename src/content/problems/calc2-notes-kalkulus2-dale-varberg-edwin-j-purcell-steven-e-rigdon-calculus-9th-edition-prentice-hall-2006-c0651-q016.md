---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 16
question_label: "12.5 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q016.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the instructions of Problem 15 for $f(x,y)=x^{2}+4y^{2}$ and $\mathbf{p}=(2,1)$.

## Hint

The level curve is an ellipse. Implicit differentiation gives its tangent slope, then compare with $\nabla f(\mathbf{p})$.

## Solution

The level curve through $(2,1)$ is
$$x^{2}+4y^{2}=8,$$
an ellipse centered at the origin with semi-axes $2\sqrt{2}$ and $\sqrt{2}$.

Since $\nabla f=(2x,8y)$,
$$\nabla f(2,1)=(4,8).$$

Sketch: draw the ellipse $x^{2}+4y^{2}=8$ and the arrow with initial point $(2,1)$ and components $(4,8)$, pointing up and to the right, normal to the ellipse. To check perpendicularity, differentiate $x^{2}+4y^{2}=8$ implicitly: $2x+8yy'=0$, so at $(2,1)$ the tangent slope is $y'=-\frac{2}{8}=-\frac{1}{2}$. The gradient has slope $2$, and $\left(-\frac{1}{2}\right)(2)=-1$. Thus $\nabla f(\mathbf{p})$ is perpendicular to the level curve at $\mathbf{p}$ and points toward increasing $f$.
