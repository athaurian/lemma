---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q010"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 10
question_label: "12.5 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q010.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find a unit vector in the direction in which $f$ increases most rapidly at $\mathbf{p}$. What is the rate of change in this direction?

10. $f(x,y)=e^{y}\sin x$; $\mathbf{p}=(5\pi/6,0)$

## Hint

$\nabla f=(e^{y}\cos x,\ e^{y}\sin x)$ is already a unit vector at $\mathbf{p}$.

## Solution

$\nabla f=(e^{y}\cos x,\ e^{y}\sin x)$, so at $(5\pi/6,0)$,
$$\nabla f=\left(\cos\frac{5\pi}{6},\ \sin\frac{5\pi}{6}\right)=\left(-\frac{\sqrt{3}}{2},\ \frac{1}{2}\right).$$
This vector has length $1$, so
$$\mathbf{u}=-\frac{\sqrt{3}}{2}\mathbf{i}+\frac{1}{2}\mathbf{j},\qquad \text{rate}=1.
