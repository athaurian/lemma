---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q004"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 4
question_label: "12.5 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q004.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

4. $f(x,y)=x^{2}-3xy+2y^{2}$; $\mathbf{p}=(-1,2)$; $\mathbf{a}=2\mathbf{i}-\mathbf{j}$

## Hint

The direction vector has length $\sqrt{5}$, so divide it by $\sqrt{5}$ before dotting with the gradient.

## Solution

$\nabla f=(2x-3y,\ -3x+4y)$, so $\nabla f(-1,2)=(-8,11)$. Since $|\mathbf{a}|=\sqrt{5}$,
$$\mathbf{u}=\frac{2}{\sqrt{5}}\mathbf{i}-\frac{1}{\sqrt{5}}\mathbf{j},$$
and
$$D_{\mathbf{u}}f(-1,2)=\frac{-16-11}{\sqrt{5}}=-\frac{27}{\sqrt{5}}=-\frac{27\sqrt{5}}{5}.$$
