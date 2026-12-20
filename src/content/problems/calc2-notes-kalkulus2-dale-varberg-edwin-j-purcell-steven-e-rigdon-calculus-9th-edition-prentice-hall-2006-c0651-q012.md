---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q012"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 12
question_label: "12.5 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q012.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find a unit vector in the direction in which $f$ increases most rapidly at $\mathbf{p}$. What is the rate of change in this direction?

12. $f(x,y,z)=xe^{yz}$; $\mathbf{p}=(2,0,-4)$

## Hint

$e^{yz}=1$ at $\mathbf{p}$, and the $z$-partial vanishes because $y=0$.

## Solution

$\nabla f=(e^{yz},\ xze^{yz},\ xye^{yz})$, so $\nabla f(2,0,-4)=(1,-8,0)$ and $|\nabla f|=\sqrt{65}$. Thus
$$\mathbf{u}=\frac{\mathbf{i}-8\mathbf{j}}{\sqrt{65}},\qquad \text{rate}=\sqrt{65}.
