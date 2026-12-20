---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q414"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 1
question_label: "11.4 Exercise 1"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q414.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

1. Let $\mathbf{a} = -3\mathbf{i} + 2\mathbf{j} - 2\mathbf{k}$, $\mathbf{b} = -\mathbf{i} + 2\mathbf{j} - 4\mathbf{k}$, and $\mathbf{c} = 7\mathbf{i} + 3\mathbf{j} - 4\mathbf{k}$. Find each of the following:

(a) $\mathbf{a}\times\mathbf{b}$ (b) $\mathbf{a}\times(\mathbf{b} + \mathbf{c})$ (c) $\mathbf{a}\cdot(\mathbf{b} + \mathbf{c})$ (d) $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$

## Hint

Use the determinant formula $\mathbf{u}\times\mathbf{v} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix}$.

## Solution

Here $\mathbf{a} = \langle -3, 2, -2\rangle$, $\mathbf{b} = \langle -1, 2, -4\rangle$, $\mathbf{c} = \langle 7, 3, -4\rangle$.

(a) $\mathbf{a}\times\mathbf{b} = \langle -4, -10, -4\rangle = -4\mathbf{i} - 10\mathbf{j} - 4\mathbf{k}$.

(b) $\mathbf{b} + \mathbf{c} = \langle 6, 5, -8\rangle$, so $\mathbf{a}\times(\mathbf{b}+\mathbf{c}) = \langle -6, -36, -27\rangle$.

(c) $\mathbf{a}\cdot(\mathbf{b}+\mathbf{c}) = -18 + 10 + 16 = 8$.

(d) $\mathbf{b}\times\mathbf{c} = \langle 4, -32, -17\rangle$, so $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \langle -98, -59, 88\rangle$.