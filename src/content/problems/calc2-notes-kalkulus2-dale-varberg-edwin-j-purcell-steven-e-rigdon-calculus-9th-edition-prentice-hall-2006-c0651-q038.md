---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 38
question_label: "12.6 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q038.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

2. $w=x^{2}y-y^{2}x$; $x=\cos t$, $y=\sin t$

## Hint

Differentiate along the path: $dw/dt=w_{x}\,x'(t)+w_{y}\,y'(t)$.

## Solution

By the Chain Rule,
$$\frac{dw}{dt}=(2xy-y^{2})(-\sin t)+(x^{2}-2xy)(\cos t).$$
With $x=\cos t$ and $y=\sin t$,
$$\frac{dw}{dt}=(2\sin t\cos t-\sin^{2}t)(-\sin t)+(\cos^{2}t-2\sin t\cos t)\cos t$$
$$=\cos^{3}t+\sin^{3}t-2\sin t\cos t(\sin t+\cos t).$$
Equivalently, this is $(\cos t+\sin t)(1-3\sin t\cos t)$.