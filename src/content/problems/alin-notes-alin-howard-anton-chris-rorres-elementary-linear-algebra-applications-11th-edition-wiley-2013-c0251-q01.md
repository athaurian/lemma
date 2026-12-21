---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 1
question_label: "4.7 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the product $A\mathbf{x}$ as a linear combination of the column vectors of $A$.

(a) $A = \begin{bmatrix} 2 & 3 \\ -1 & 4 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 4 & 0 & -1 \\ 3 & 6 & 2 \\ 0 & -1 & 4 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} -2 \\ 3 \\ 5 \end{bmatrix}$

## Hint

The product $A\mathbf{x}$ is the linear combination of the columns of $A$ whose coefficients are the entries of $\mathbf{x}$.

## Solution

**(a)** With $\mathbf{c}_1 = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$ and $\mathbf{c}_2 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$,

$$A\mathbf{x} = 1\mathbf{c}_1 + 2\mathbf{c}_2 = \begin{bmatrix} 2 \\ -1 \end{bmatrix} + 2\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 8 \\ 7 \end{bmatrix}.$$

**(b)** With $\mathbf{c}_1 = \begin{bmatrix} 4 \\ 3 \\ 0 \end{bmatrix}$, $\mathbf{c}_2 = \begin{bmatrix} 0 \\ 6 \\ -1 \end{bmatrix}$, and $\mathbf{c}_3 = \begin{bmatrix} -1 \\ 2 \\ 4 \end{bmatrix}$,

$$A\mathbf{x} = -2\mathbf{c}_1 + 3\mathbf{c}_2 + 5\mathbf{c}_3 = \begin{bmatrix} -8 \\ -6 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ 18 \\ -3 \end{bmatrix} + \begin{bmatrix} -5 \\ 10 \\ 20 \end{bmatrix} = \begin{bmatrix} -13 \\ 22 \\ 17 \end{bmatrix}.$$
