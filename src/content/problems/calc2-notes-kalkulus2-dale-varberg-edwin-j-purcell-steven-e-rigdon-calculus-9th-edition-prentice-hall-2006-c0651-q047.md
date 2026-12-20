---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q047"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 47
question_label: "12.6 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q047.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

11. $w=\sqrt{x^{2}+y^{2}+z^{2}}$; $x=\cos st$, $y=\sin st$, $z=s^{2}t$

## Hint

Since $x^{2}+y^{2}=\cos^{2}st+\sin^{2}st=1$, the function simplifies to $w=\sqrt{1+s^{4}t^{2}}$.

## Solution

Because $x^{2}+y^{2}=\cos^{2}st+\sin^{2}st=1$,
$$w=\sqrt{1+(s^{2}t)^{2}}=\sqrt{1+s^{4}t^{2}}.$$
Then
$$\frac{\partial w}{\partial t}=\frac{1}{2\sqrt{1+s^{4}t^{2}}}\cdot 2s^{4}t=\frac{s^{4}t}{\sqrt{1+s^{4}t^{2}}}.$$
The same result comes from the Chain Rule, since
$$x\,x_{t}+y\,y_{t}=\cos st(-s\sin st)+\sin st(s\cos st)=0$$
and $z\,z_{t}=s^{2}t\cdot s^{2}=s^{4}t$.