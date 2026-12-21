---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 98
question_label: "4.9 Exercise 32"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q98.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In each part of the accompanying figure, find the standard matrix for the pictured operator.

![The three pictured operators: (a) (x,y,z) maps to (x,z,y), (b) (x,y,z) maps to (z,y,x), (c) (x,y,z) maps to (y,x,z)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q98-fig1.svg)

## Hint

Read each picture as a permutation of the coordinates and compute the images of $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$.

## Solution

**(a)** The operator is $T(x,y,z) = (x,z,y)$, so $T(\mathbf{e}_1) = (1,0,0)$, $T(\mathbf{e}_2) = (0,0,1)$, $T(\mathbf{e}_3) = (0,1,0)$, giving

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$

**(b)** The operator is $T(x,y,z) = (z,y,x)$, giving

$$A = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}.$$

**(c)** The operator is $T(x,y,z) = (y,x,z)$, giving

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
