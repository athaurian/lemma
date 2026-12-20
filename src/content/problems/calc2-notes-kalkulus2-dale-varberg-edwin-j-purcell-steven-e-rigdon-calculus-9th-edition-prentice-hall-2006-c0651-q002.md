---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q002"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 2
question_label: "12.5 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q002.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

2. $f(x,y)=y^{2}\ln x$; $\mathbf{p}=(1,4)$; $\mathbf{a}=\mathbf{i}-\mathbf{j}$

## Hint

Compute the gradient, then dot it with the unit vector in the direction of $\mathbf{a}$.

## Solution

$\nabla f=\left(\dfrac{y^{2}}{x},\ 2y\ln x\right)$, so $\nabla f(1,4)=(16,0)$. The unit vector is $\mathbf{u}=\dfrac{1}{\sqrt{2}}(\mathbf{i}-\mathbf{j})$, hence
$$D_{\mathbf{u}}f(1,4)=\frac{16}{\sqrt{2}}-\frac{0}{\sqrt{2}}=8\sqrt{2}.$$
