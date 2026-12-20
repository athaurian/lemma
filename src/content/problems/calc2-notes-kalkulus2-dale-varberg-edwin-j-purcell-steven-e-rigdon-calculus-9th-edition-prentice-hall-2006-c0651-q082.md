---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 82
question_label: "12.7 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q082.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the total differential $dz$ to approximate the change in $z$ as $(x,y)$ moves from $P$ to $Q$. Then use a calculator to find the corresponding exact change $\Delta z$ (to the accuracy of your calculator). See Example 3.

12. $z=\tan^{-1}xy$; $P(-2,-0.5)$, $Q(-2.03,-0.51)$

## Hint

Use $dz=z_{x}(P)\,dx+z_{y}(P)\,dy$ with $dx=-0.03$ and $dy=-0.01$. At $P$, $x^{2}y^{2}=1$.

## Solution

The partial derivatives are
$$z_{x}=\frac{y}{1+x^{2}y^{2}},\qquad z_{y}=\frac{x}{1+x^{2}y^{2}}.$$
At $P(-2,-0.5)$, $x^{2}y^{2}=1$, so $z_{x}=-1/4$ and $z_{y}=-1$. With $dx=-0.03$ and $dy=-0.01$,
$$dz=\left(-\frac14\right)(-0.03)+(-1)(-0.01)=0.0075+0.01=0.0175.$$
The exact change is
$$\Delta z=\tan^{-1}(1.0353)-\tan^{-1}(1)\approx 0.802740-0.785398=0.017342.$$