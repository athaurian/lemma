---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q042"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 42
question_label: "12.6 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q042.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find $dw/dt$ by using the Chain Rule. Express your final answer in terms of $t$.

6. $w=xy+yz+xz$; $x=t^{2}$, $y=1-t^{2}$, $z=1-t$

## Hint

Group the terms by $dx/dt$, $dy/dt$ and $dz/dt$, then substitute.

## Solution

By the Chain Rule,
$$\frac{dw}{dt}=(y+z)\frac{dx}{dt}+(x+z)\frac{dy}{dt}+(x+y)\frac{dz}{dt}.$$
Here $x'=2t$, $y'=-2t$, $z'=-1$, and
$$y+z=2-t-t^{2},\qquad x+z=1-t+t^{2},\qquad x+y=1,$$
so
$$\frac{dw}{dt}=2t(2-t-t^{2})-2t(1-t+t^{2})-1=2t-4t^{3}-1.$$
As a check, substituting first gives $w=1-t+t^{2}-t^{4}$, whose derivative is $2t-4t^{3}-1$.