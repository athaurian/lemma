---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q007"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 7
question_label: "12.5 Exercise 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q007.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

7. $f(x,y,z)=x^{3}y-y^{2}z^{2}$; $\mathbf{p}=(-2,1,3)$; $\mathbf{a}=\mathbf{i}-2\mathbf{j}+2\mathbf{k}$

## Hint

$|\mathbf{a}|=3$; compute all three partial derivatives at $\mathbf{p}$.

## Solution

$\nabla f=(3x^{2}y,\ x^{3}-2yz^{2},\ -2y^{2}z)$, so $\nabla f(-2,1,3)=(12,-26,-6)$. Since $|\mathbf{a}|=3$, $\mathbf{u}=\frac{1}{3}\mathbf{i}-\frac{2}{3}\mathbf{j}+\frac{2}{3}\mathbf{k}$, hence
$$D_{\mathbf{u}}f(-2,1,3)=\frac{12+52-12}{3}=\frac{52}{3}.$$
