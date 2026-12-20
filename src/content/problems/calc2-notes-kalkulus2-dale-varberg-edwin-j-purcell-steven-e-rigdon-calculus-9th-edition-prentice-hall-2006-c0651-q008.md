---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q008"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 8
question_label: "12.5 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q008.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

8. $f(x,y,z)=x^{2}+y^{2}+z^{2}$; $\mathbf{p}=(1,-1,2)$; $\mathbf{a}=\sqrt{2}\,\mathbf{i}-\mathbf{j}-\mathbf{k}$

## Hint

$|\mathbf{a}|=2$ and $\nabla f=(2x,2y,2z)$.

## Solution

$\nabla f=(2x,2y,2z)$, so $\nabla f(1,-1,2)=(2,-2,4)$. Since $|\mathbf{a}|=\sqrt{2+1+1}=2$,
$$\mathbf{u}=\frac{\sqrt{2}}{2}\mathbf{i}-\frac{1}{2}\mathbf{j}-\frac{1}{2}\mathbf{k},$$
and
$$D_{\mathbf{u}}f(1,-1,2)=\sqrt{2}+1-2=\sqrt{2}-1.$$
