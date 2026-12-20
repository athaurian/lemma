---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q005"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 5
question_label: "12.5 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q005.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

5. $f(x,y)=e^{x}\sin y$; $\mathbf{p}=(0,\pi/4)$; $\mathbf{a}=\mathbf{i}+\sqrt{3}\,\mathbf{j}$

## Hint

$|\mathbf{a}|=2$, and both partial derivatives equal $\sqrt{2}/2$ at $\mathbf{p}$.

## Solution

$\nabla f=(e^{x}\sin y,\ e^{x}\cos y)$, so $\nabla f(0,\pi/4)=\left(\dfrac{\sqrt{2}}{2},\dfrac{\sqrt{2}}{2}\right)$. Since $|\mathbf{a}|=2$,
$$\mathbf{u}=\frac{1}{2}\mathbf{i}+\frac{\sqrt{3}}{2}\mathbf{j},$$
and
$$D_{\mathbf{u}}f(0,\pi/4)=\frac{\sqrt{2}}{2}\cdot\frac{1}{2}+\frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2}=\frac{\sqrt{2}+\sqrt{6}}{4}.$$
