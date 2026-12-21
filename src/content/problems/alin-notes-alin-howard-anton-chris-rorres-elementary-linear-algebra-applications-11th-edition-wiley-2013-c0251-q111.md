---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 111
question_label: "4.10 Exercise 5"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q111.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, let $T_A$ and $T_B$ be the operators whose standard matrices are given. Find the standard matrices for $T_B \circ T_A$ and $T_A \circ T_B$.

$$A = \begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix}$$

## Hint

The standard matrix of $T_B \circ T_A$ is $BA$, and that of $T_A \circ T_B$ is $AB$.

## Solution

$$BA = \begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix} = \begin{bmatrix} -10 & -7 \\ 5 & -10 \end{bmatrix}$$

$$AB = \begin{bmatrix} 1 & -2 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 2 & -3 \\ 5 & 0 \end{bmatrix} = \begin{bmatrix} -8 & -3 \\ 13 & -12 \end{bmatrix}$$
