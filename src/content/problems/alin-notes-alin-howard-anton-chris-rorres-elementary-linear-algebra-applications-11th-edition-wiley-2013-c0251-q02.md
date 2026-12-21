---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 2
question_label: "4.7 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the product $A\mathbf{x}$ as a linear combination of the column vectors of $A$.

(a) $A = \begin{bmatrix} -3 & 6 & 2 \\ 5 & -4 & 0 \\ 2 & 3 & -1 \\ 1 & 8 & 3 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 5 \end{bmatrix}$

(b) $A = \begin{bmatrix} 2 & 1 & 5 \\ 6 & 3 & -8 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 3 \\ 0 \\ -5 \end{bmatrix}$

## Hint

Write $A\mathbf{x}$ as $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 + x_3\mathbf{c}_3$, where $\mathbf{c}_j$ is the $j$-th column of $A$.

## Solution

**(a)** The columns are $\mathbf{c}_1 = \begin{bmatrix} -3 \\ 5 \\ 2 \\ 1 \end{bmatrix}$, $\mathbf{c}_2 = \begin{bmatrix} 6 \\ -4 \\ 3 \\ 8 \end{bmatrix}$, and $\mathbf{c}_3 = \begin{bmatrix} 2 \\ 0 \\ -1 \\ 3 \end{bmatrix}$, so

$$A\mathbf{x} = -\mathbf{c}_1 + 2\mathbf{c}_2 + 5\mathbf{c}_3 = \begin{bmatrix} 3 \\ -5 \\ -2 \\ -1 \end{bmatrix} + \begin{bmatrix} 12 \\ -8 \\ 6 \\ 16 \end{bmatrix} + \begin{bmatrix} 10 \\ 0 \\ -5 \\ 15 \end{bmatrix} = \begin{bmatrix} 25 \\ -13 \\ -1 \\ 30 \end{bmatrix}.$$

**(b)** The columns are $\mathbf{c}_1 = \begin{bmatrix} 2 \\ 6 \end{bmatrix}$, $\mathbf{c}_2 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}$, and $\mathbf{c}_3 = \begin{bmatrix} 5 \\ -8 \end{bmatrix}$, so

$$A\mathbf{x} = 3\mathbf{c}_1 + 0\mathbf{c}_2 - 5\mathbf{c}_3 = \begin{bmatrix} 6 \\ 18 \end{bmatrix} - 5\begin{bmatrix} 5 \\ -8 \end{bmatrix} = \begin{bmatrix} -19 \\ 58 \end{bmatrix}.$$
