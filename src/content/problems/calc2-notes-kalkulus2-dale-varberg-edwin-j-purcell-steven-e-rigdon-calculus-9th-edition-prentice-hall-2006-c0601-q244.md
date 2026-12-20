---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q244"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 8
question_label: "11.10 Sample Test 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q244.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 623 / book p. 614)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{a} = 2\mathbf{i}-\mathbf{j}+\mathbf{k}$, $\mathbf{b} = -\mathbf{i}+3\mathbf{j}+2\mathbf{k}$, and $\mathbf{c} = \mathbf{i}+2\mathbf{j}-\mathbf{k}$. Find each of the following:

(a) $\mathbf{a}\times\mathbf{b}$

(b) $\mathbf{a}\times(\mathbf{b}+\mathbf{c})$

(c) $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$

(d) $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$

## Hint

Use the determinant form for cross products and remember $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \ne (\mathbf{a}\times\mathbf{b})\times\mathbf{c}$.

## Solution

(a) $\mathbf{a}\times\mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 2 & -1 & 1 \\ -1 & 3 & 2 \end{vmatrix} = (-5,-5,5)$.

(b) $\mathbf{b}+\mathbf{c} = (0,5,1)$, so $\mathbf{a}\times(\mathbf{b}+\mathbf{c}) = (-6,-2,10)$.

(c) $\mathbf{b}\times\mathbf{c} = (-7,1,-5)$, so $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = -14-1-5 = -20$.

(d) $\mathbf{a}\times(-7,1,-5) = (4,3,-5)$.
