---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 39
question_label: "12.6 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q039.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

3. $w=e^{x}\sin y+e^{y}\sin x$; $x=3t$, $y=2t$

## Hint

Differentiate along the path: $dw/dt=w_{x}\,x'(t)+w_{y}\,y'(t)$.

## Solution

The partial derivatives are
$$w_{x}=e^{x}\sin y+e^{y}\cos x,\qquad w_{y}=e^{x}\cos y+e^{y}\sin x,$$
and $x'=3$, $y'=2$. Hence
$$\frac{dw}{dt}=3\left(e^{x}\sin y+e^{y}\cos x\right)+2\left(e^{x}\cos y+e^{y}\sin x\right).$$
Substituting $x=3t$ and $y=2t$,
$$\frac{dw}{dt}=3\left(e^{3t}\sin 2t+e^{2t}\cos 3t\right)+2\left(e^{3t}\cos 2t+e^{2t}\sin 3t\right).$$