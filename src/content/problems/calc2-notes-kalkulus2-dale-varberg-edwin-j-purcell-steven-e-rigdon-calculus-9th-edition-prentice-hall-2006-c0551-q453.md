---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q453"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 40
question_label: "11.4 Exercise 40"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

40. Use the method of Example 5 to show directly that, if $\mathbf{u} = u_1\mathbf{i} + u_2\mathbf{j} + u_3\mathbf{k}$ and $\mathbf{v} = v_1\mathbf{i} + v_2\mathbf{j} + v_3\mathbf{k}$, then

$$\mathbf{u}\times\mathbf{v} = (u_2v_3 - u_3v_2)\mathbf{i} + (u_3v_1 - u_1v_3)\mathbf{j} + (u_1v_2 - u_2v_1)\mathbf{k}.$$

## Hint

Expand using the distributive law and $\mathbf{i}\times\mathbf{j} = \mathbf{k}$, $\mathbf{j}\times\mathbf{k} = \mathbf{i}$, $\mathbf{k}\times\mathbf{i} = \mathbf{j}$, with $\mathbf{i}\times\mathbf{i} = \mathbf{0}$ and so on.

## Solution

$$\mathbf{u}\times\mathbf{v} = (u_1\mathbf{i} + u_2\mathbf{j} + u_3\mathbf{k})\times(v_1\mathbf{i} + v_2\mathbf{j} + v_3\mathbf{k}).$$

Using distributivity, the terms with equal basis vectors vanish, and

$$\mathbf{i}\times\mathbf{j} = \mathbf{k}, \quad \mathbf{j}\times\mathbf{i} = -\mathbf{k}, \quad \mathbf{j}\times\mathbf{k} = \mathbf{i}, \quad \mathbf{k}\times\mathbf{j} = -\mathbf{i}, \quad \mathbf{k}\times\mathbf{i} = \mathbf{j}, \quad \mathbf{i}\times\mathbf{k} = -\mathbf{j}.$$

Collecting the $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ terms:

$$\mathbf{u}\times\mathbf{v} = (u_2v_3 - u_3v_2)\mathbf{i} + (u_3v_1 - u_1v_3)\mathbf{j} + (u_1v_2 - u_2v_1)\mathbf{k}.$$

This is exactly the expansion of the determinant $\begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix}$ along its first row.
