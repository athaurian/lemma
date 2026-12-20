---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 37
question_label: "12.6 Exercise 1"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q037.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

1. $w=x^{2}y^{3}$; $x=t^{2}$, $y=t^{2}$

## Hint

Apply $dw/dt=(\partial w/\partial x)(dx/dt)+(\partial w/\partial y)(dy/dt)$, then substitute $x$ and $y$ in terms of $t$.

## Solution

With $x=t^{2}$ and $y=t^{2}$,
$$w=x^{2}y^{3}=(t^{2})^{2}(t^{2})^{3}=t^{10},$$
so $dw/dt=10t^{9}$.

By the Chain Rule,
$$\frac{dw}{dt}=\frac{\partial w}{\partial x}\frac{dx}{dt}+\frac{\partial w}{\partial y}\frac{dy}{dt}=(2xy^{3})(2t)+(3x^{2}y^{2})(2t).$$
Substituting $x=y=t^{2}$ gives
$$\frac{dw}{dt}=4t^{9}+6t^{9}=10t^{9}.$$