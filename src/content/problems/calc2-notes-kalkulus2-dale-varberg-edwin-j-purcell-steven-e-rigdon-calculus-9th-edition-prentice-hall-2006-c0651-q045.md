---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 45
question_label: "12.6 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q045.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

9. $w=e^{x^{2}+y^{2}}$; $x=s\sin t$, $y=t\sin s$

## Hint

The outer function is exponential, so $\partial w/\partial t=2e^{x^{2}+y^{2}}(x\,x_{t}+y\,y_{t})$.

## Solution

By the Chain Rule,
$$\frac{\partial w}{\partial t}=2e^{x^{2}+y^{2}}\left(x\frac{\partial x}{\partial t}+y\frac{\partial y}{\partial t}\right).$$
Here $x_{t}=s\cos t$ and $y_{t}=\sin s$, so
$$\frac{\partial w}{\partial t}=2e^{x^{2}+y^{2}}\left(s^{2}\sin t\cos t+t\sin^{2}s\right).$$
Substituting $x=s\sin t$ and $y=t\sin s$ in the exponent,
$$\frac{\partial w}{\partial t}=2e^{s^{2}\sin^{2}t+t^{2}\sin^{2}s}\left(s^{2}\sin t\cos t+t\sin^{2}s\right).$$