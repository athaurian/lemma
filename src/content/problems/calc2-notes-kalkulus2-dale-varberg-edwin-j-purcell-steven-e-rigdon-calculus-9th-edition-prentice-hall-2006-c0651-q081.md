---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q081"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 81
question_label: "12.7 Exercise 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q081.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the total differential $dz$ to approximate the change in $z$ as $(x,y)$ moves from $P$ to $Q$. Then use a calculator to find the corresponding exact change $\Delta z$ (to the accuracy of your calculator). See Example 3.

11. $z=\ln(x^{2}y)$; $P(-2,4)$, $Q(-1.98,3.96)$

## Hint

Use $dz=z_{x}(P)\,dx+z_{y}(P)\,dy$ with $dx=0.02$ and $dy=-0.04$.

## Solution

The partial derivatives are
$$z_{x}=\frac{2}{x},\qquad z_{y}=\frac{1}{y},$$
so at $P(-2,4)$, $z_{x}=-1$ and $z_{y}=1/4$. With $dx=0.02$ and $dy=-0.04$,
$$dz=(-1)(0.02)+\frac{1}{4}(-0.04)=-0.02-0.01=-0.03.$$
The exact change is
$$\Delta z=\ln\left((1.98)^{2}(3.96)\right)-\ln(16)=\ln(15.524784)-\ln 16\approx -0.030151.$$