---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q011"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 11
question_label: "12.5 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q011.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find a unit vector in the direction in which $f$ increases most rapidly at $\mathbf{p}$. What is the rate of change in this direction?

11. $f(x,y,z)=x^{2}yz$; $\mathbf{p}=(1,-1,2)$

## Hint

Compute the three partial derivatives at $\mathbf{p}$ and normalize.

## Solution

$\nabla f=(2xyz,\ x^{2}z,\ x^{2}y)$, so $\nabla f(1,-1,2)=(-4,2,-1)$ and $|\nabla f|=\sqrt{16+4+1}=\sqrt{21}$. Thus
$$\mathbf{u}=\frac{-4\mathbf{i}+2\mathbf{j}-\mathbf{k}}{\sqrt{21}},\qquad \text{rate}=\sqrt{21}.
