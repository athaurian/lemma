---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q013"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 13
question_label: "12.5 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q013.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

13. In what direction $\mathbf{u}$ does $f(x,y)=1-x^{2}-y^{2}$ decrease most rapidly at $\mathbf{p}=(-1,2)$?

## Hint

Decrease is fastest in the direction $-\nabla f(\mathbf{p})$, normalized.

## Solution

$\nabla f=(-2x,-2y)$, so $\nabla f(-1,2)=(2,-4)$. The direction of most rapid decrease is $-\nabla f=( -2,4)$, normalized:
$$\mathbf{u}=\frac{-\mathbf{i}+2\mathbf{j}}{\sqrt{5}}.
