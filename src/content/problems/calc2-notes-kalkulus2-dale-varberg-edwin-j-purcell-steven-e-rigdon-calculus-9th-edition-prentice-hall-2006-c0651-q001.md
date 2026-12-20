---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q001"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 1
question_label: "12.5 Exercise 1"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q001.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

1. $f(x,y)=x^{2}y$; $\mathbf{p}=(1,2)$; $\mathbf{a}=3\mathbf{i}-4\mathbf{j}$

## Hint

Normalize $\mathbf{a}$ to a unit vector $\mathbf{u}$, then compute $D_{\mathbf{u}}f(\mathbf{p})=\nabla f(\mathbf{p})\cdot\mathbf{u}$.

## Solution

$\nabla f=(2xy,\ x^{2})$, so at $\mathbf{p}=(1,2)$, $\nabla f(\mathbf{p})=(4,1)$. Since $|\mathbf{a}|=\sqrt{3^{2}+4^{2}}=5$,
$$\mathbf{u}=\frac{\mathbf{a}}{|\mathbf{a}|}=\frac{3}{5}\mathbf{i}-\frac{4}{5}\mathbf{j}.$$
Thus
$$D_{\mathbf{u}}f(1,2)=4\cdot\frac{3}{5}+1\cdot\left(-\frac{4}{5}\right)=\frac{8}{5}.$$
