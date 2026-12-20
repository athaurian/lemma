---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q358"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 32
question_label: "11.3 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q358.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 582)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-34, find each of the given projections if $\mathbf{u} = 3\mathbf{i} + 2\mathbf{j} + \mathbf{k}$, $\mathbf{v} = 2\mathbf{i} - \mathbf{k}$, and $\mathbf{w} = \mathbf{i} + 5\mathbf{j} - 3\mathbf{k}$.

32. $\operatorname{proj}_{\mathbf{w}}(\mathbf{u} + \mathbf{v})$

## Hint

Use $\operatorname{proj}_{\mathbf{b}}\mathbf{a} = \dfrac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{b}\|^2}\mathbf{b}$.

## Solution

$\mathbf{u} + \mathbf{v} = \langle 5, 2, 0\rangle$ and $\mathbf{w}\cdot(\mathbf{u}+\mathbf{v}) = 5 + 10 = 15$ with $\|\mathbf{w}\|^2 = 35$, so the projection is $\frac{15}{35}\langle 1, 5, -3\rangle = \left\langle \frac{3}{7}, \frac{15}{7}, -\frac{9}{7}\right\rangle$.