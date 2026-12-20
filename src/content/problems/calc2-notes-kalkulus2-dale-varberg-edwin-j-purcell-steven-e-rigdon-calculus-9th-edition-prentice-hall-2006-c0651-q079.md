---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q079"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 79
question_label: "12.7 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q079.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the total differential $dz$ to approximate the change in $z$ as $(x,y)$ moves from $P$ to $Q$. Then use a calculator to find the corresponding exact change $\Delta z$ (to the accuracy of your calculator). See Example 3.

9. $z=2x^{2}y^{3}$; $P(1,1)$, $Q(0.99,1.02)$

## Hint

Use $dz=z_{x}(P)\,dx+z_{y}(P)\,dy$ with $dx=-0.01$ and $dy=0.02$.

## Solution

The partial derivatives are
$$z_{x}=4xy^{3},\qquad z_{y}=6x^{2}y^{2},$$
so at $P(1,1)$, $z_{x}=4$ and $z_{y}=6$. With $dx=0.99-1=-0.01$ and $dy=1.02-1=0.02$,
$$dz=4(-0.01)+6(0.02)=-0.04+0.12=0.08.$$
The exact change is
$$\Delta z=2(0.99)^{2}(1.02)^{3}-2\approx 0.080180.$$
The differential approximation is slightly low, by about $0.00018$.