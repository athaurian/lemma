---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 24
question_label: "12.5 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q024.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Given that $f_x(2,4)=-3$ and $f_y(2,4)=8$, find the directional derivative of $f$ at $(2,4)$ in the direction toward $(5,0)$.

## Hint

Normalize the vector from $(2,4)$ to $(5,0)$.

## Solution

The direction from $(2,4)$ toward $(5,0)$ is $(3,-4)$, whose length is $5$, so $\mathbf{u}=\frac{3}{5}\mathbf{i}-\frac{4}{5}\mathbf{j}$. Therefore
$$D_{\mathbf{u}}f(2,4)=(-3)\frac{3}{5}+8\left(-\frac{4}{5}\right)=-\frac{9}{5}-\frac{32}{5}=-\frac{41}{5}.$$
