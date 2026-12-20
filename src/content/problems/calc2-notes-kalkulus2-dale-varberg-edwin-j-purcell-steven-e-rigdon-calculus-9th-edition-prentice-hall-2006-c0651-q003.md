---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q003"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 3
question_label: "12.5 Exercise 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q003.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the directional derivative of $f$ at the point $\mathbf{p}$ in the direction of $\mathbf{a}$.

3. $f(x,y)=2x^{2}+xy-y^{2}$; $\mathbf{p}=(3,-2)$; $\mathbf{a}=\mathbf{i}-\mathbf{j}$

## Hint

Evaluate $\nabla f$ at $\mathbf{p}$ and dot it with $(\mathbf{i}-\mathbf{j})/\sqrt{2}$.

## Solution

$\nabla f=(4x+y,\ x-2y)$, so $\nabla f(3,-2)=(10,7)$. With $\mathbf{u}=\dfrac{1}{\sqrt{2}}(\mathbf{i}-\mathbf{j})$,
$$D_{\mathbf{u}}f(3,-2)=\frac{10-7}{\sqrt{2}}=\frac{3}{\sqrt{2}}=\frac{3\sqrt{2}}{2}.$$
