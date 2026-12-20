---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 43
question_label: "12.6 Exercise 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q043.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

7. $w=x^{2}y$; $x=st$, $y=s-t$

## Hint

Here $x$ and $y$ depend on both $s$ and $t$, so $\partial w/\partial t=w_{x}x_{t}+w_{y}y_{t}$.

## Solution

By the Chain Rule,
$$\frac{\partial w}{\partial t}=\frac{\partial w}{\partial x}\frac{\partial x}{\partial t}+\frac{\partial w}{\partial y}\frac{\partial y}{\partial t}=2xy\cdot s+x^{2}\cdot(-1).$$
Substituting $x=st$ and $y=s-t$,
$$\frac{\partial w}{\partial t}=2s^{2}t(s-t)-s^{2}t^{2}=2s^{3}t-2s^{2}t^{2}-s^{2}t^{2}=2s^{3}t-3s^{2}t^{2}=s^{2}t(2s-3t).$$