---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q049"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 49
question_label: "12.6 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q049.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

13. If $z=x^{2}y$, $x=2t+s$, and $y=1-st^{2}$, find
$$\left.\frac{\partial z}{\partial t}\right|_{s=1,\,t=-2}$$

## Hint

Use $z_{t}=z_{x}x_{t}+z_{y}y_{t}$ and evaluate only after substituting $s=1$, $t=-2$.

## Solution

By the Chain Rule,
$$\frac{\partial z}{\partial t}=(2xy)(2)+(x^{2})(-2st)=4xy-2stx^{2}.$$
At $s=1$, $t=-2$,
$$x=2(-2)+1=-3,\qquad y=1-(1)(4)=-3.$$
Hence
$$\left.\frac{\partial z}{\partial t}\right|_{s=1,\,t=-2}=4(-3)(-3)-2(1)(-2)(-3)^{2}=36+36=72.$$