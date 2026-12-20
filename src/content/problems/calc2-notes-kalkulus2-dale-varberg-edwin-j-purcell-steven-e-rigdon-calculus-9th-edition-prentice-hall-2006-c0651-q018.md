---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 18
question_label: "12.5 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Find the directional derivative of $f(x,y)=e^{-x}\cos y$ at $(0,\pi/3)$ in the direction toward the origin.

## Hint

From $(0,\pi/3)$ toward the origin the unit direction is $(0,-1)$.

## Solution

The direction from $(0,\pi/3)$ toward $(0,0)$ is $(0,-\pi/3)$, whose unit vector is $\mathbf{u}=(0,-1)$.

Since $\nabla f=(-e^{-x}\cos y,\ -e^{-x}\sin y)$,
$$\nabla f(0,\pi/3)=\left(-\frac{1}{2},\ -\frac{\sqrt{3}}{2}\right).$$
Therefore
$$D_{\mathbf{u}}f(0,\pi/3)=\left(-\frac{1}{2}\right)(0)+\left(-\frac{\sqrt{3}}{2}\right)(-1)=\frac{\sqrt{3}}{2}.$$
