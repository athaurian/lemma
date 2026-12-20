---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q006"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 6
question_label: "12.5 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q006.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

6. $f(x,y)=e^{-xy}$; $\mathbf{p}=(1,-1)$; $\mathbf{a}=-\mathbf{i}+\sqrt{3}\,\mathbf{j}$

## Hint

$\nabla f=(-ye^{-xy},\ -xe^{-xy})$ and $|\mathbf{a}|=2$.

## Solution

$\nabla f=(-ye^{-xy},\ -xe^{-xy})$, so at $(1,-1)$ we get $\nabla f=(e,-e)$. With $\mathbf{u}=\dfrac{1}{2}(-\mathbf{i}+\sqrt{3}\mathbf{j})$,
$$D_{\mathbf{u}}f(1,-1)=e\left(-\frac{1}{2}\right)-e\cdot\frac{\sqrt{3}}{2}=-\frac{e(1+\sqrt{3})}{2}.$$
