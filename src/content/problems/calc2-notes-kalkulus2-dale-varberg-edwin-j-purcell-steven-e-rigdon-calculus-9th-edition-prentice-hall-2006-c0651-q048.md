---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q048"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 48
question_label: "12.6 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q048.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, find $\partial w/\partial t$ by using the Chain Rule. Express your final answer in terms of $s$ and $t$.

12. $w=e^{x+y+z}$; $x=s+t$, $y=s-t$, $z=t^{2}$

## Hint

First note that $x+y+z=2s+t^{2}$, so $w=e^{2s+t^{2}}$.

## Solution

Since $x+y+z=(s+t)+(s-t)+t^{2}=2s+t^{2}$,
$$w=e^{2s+t^{2}},$$
and therefore
$$\frac{\partial w}{\partial t}=2t\,e^{2s+t^{2}}.$$
Equivalently, by the Chain Rule, $\partial w/\partial t=e^{x+y+z}(1-1+2t)=2t\,e^{2s+t^{2}}$.