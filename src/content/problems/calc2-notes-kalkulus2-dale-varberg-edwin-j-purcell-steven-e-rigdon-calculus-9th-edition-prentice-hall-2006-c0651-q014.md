---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q014"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 14
question_label: "12.5 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q014.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

14. In what direction $\mathbf{u}$ does $f(x,y)=\sin(3x-y)$ decrease most rapidly at $\mathbf{p}=(\pi/6,\pi/4)$?

## Hint

At $\mathbf{p}$ we have $3x-y=\pi/4$, so $\cos(3x-y)=\sqrt{2}/2$.

## Solution

$\nabla f=(3\cos(3x-y),\ -\cos(3x-y))$. At $\mathbf{p}$, $3x-y=\pi/4$, so $\cos(3x-y)=\sqrt{2}/2$ and
$$\nabla f=\left(\frac{3\sqrt{2}}{2},\ -\frac{\sqrt{2}}{2}\right),\qquad |\nabla f|=\sqrt{5}.$$
The direction of most rapid decrease is $-\nabla f$ normalized:
$$\mathbf{u}=\frac{-3\mathbf{i}+\mathbf{j}}{\sqrt{10}}.
