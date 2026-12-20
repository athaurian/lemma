---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q009"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 9
question_label: "12.5 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q009.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find a unit vector in the direction in which $f$ increases most rapidly at $\mathbf{p}$. What is the rate of change in this direction?

9. $f(x,y)=x^{3}-y^{5}$; $\mathbf{p}=(2,-1)$

## Hint

The direction of fastest increase is $\nabla f(\mathbf{p})$, and the rate is $|\nabla f(\mathbf{p})|$.

## Solution

$\nabla f=(3x^{2},-5y^{4})$, so $\nabla f(2,-1)=(12,-5)$ and $|\nabla f|=\sqrt{144+25}=13$. Thus
$$\mathbf{u}=\frac{12}{13}\mathbf{i}-\frac{5}{13}\mathbf{j},\qquad \text{rate}=13.
