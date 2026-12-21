---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 30
question_label: "4.7 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the column space of

$$A = \begin{bmatrix} 2 & 6 & 0 & 8 & 4 & 12 & 4 \\ 3 & 9 & -2 & 8 & 6 & 18 & 6 \\ 3 & 9 & -7 & -2 & 6 & -3 & -1 \\ 2 & 6 & 5 & 18 & 4 & 33 & 11 \\ 1 & 3 & -2 & 0 & 2 & 6 & 2 \end{bmatrix}$$

that consists of column vectors of $A$.

## Hint

Reduce $A$ to reduced row echelon form. The pivot columns of $A$ itself (not of the reduced matrix) form the desired basis.

## Solution

The reduced row echelon form of $A$ is

$$\begin{bmatrix} 1 & 3 & 0 & 4 & 2 & 0 & 0 \\ 0 & 0 & 1 & 2 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 & 1/3 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

with leading 1's in columns 1, 3, and 6. Hence a basis is

$$\left\{\begin{bmatrix} 2 \\ 3 \\ 3 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ -2 \\ -7 \\ 5 \\ -2 \end{bmatrix}, \begin{bmatrix} 12 \\ 18 \\ -3 \\ 33 \\ 6 \end{bmatrix}\right\}.$$
