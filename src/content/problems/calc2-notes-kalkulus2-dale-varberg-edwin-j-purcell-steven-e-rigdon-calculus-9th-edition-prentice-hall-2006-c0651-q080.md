---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q080"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 80
question_label: "12.7 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q080.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the total differential $dz$ to approximate the change in $z$ as $(x,y)$ moves from $P$ to $Q$. Then use a calculator to find the corresponding exact change $\Delta z$ (to the accuracy of your calculator). See Example 3.

10. $z=x^{2}-5xy+y$; $P(2,3)$, $Q(2.03,2.98)$

## Hint

Use $dz=z_{x}(P)\,dx+z_{y}(P)\,dy$ with $dx=0.03$ and $dy=-0.02$.

## Solution

The partial derivatives are
$$z_{x}=2x-5y,\qquad z_{y}=-5x+1,$$
so at $P(2,3)$, $z_{x}=-11$ and $z_{y}=-9$. With $dx=0.03$ and $dy=-0.02$,
$$dz=-11(0.03)+(-9)(-0.02)=-0.33+0.18=-0.15.$$
The exact change is
$$\Delta z=\left(2.03^{2}-5(2.03)(2.98)+2.98\right)-\left(2^{2}-5(2)(3)+3\right)=-23.1461-(-23)=-0.1461.$$