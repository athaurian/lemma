---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 4
question_label: "4.7 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether $\mathbf{b}$ is in the column space of $A$, and if so, express $\mathbf{b}$ as a linear combination of the column vectors of $A$.

(a) $A = \begin{bmatrix} 1 & -1 & 1 \\ -1 & 1 & -1 \\ -1 & -1 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 2 & 1 \\ 1 & 2 & 1 & 3 \\ 0 & 1 & 2 & 2 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 4 \\ 3 \\ 5 \\ 7 \end{bmatrix}$

## Hint

Solve $A\mathbf{x} = \mathbf{b}$. The vector $\mathbf{b}$ is in the column space exactly when the system is consistent.

## Solution

**(a)** The second row of $A$ is the negative of the first, so any vector in the column space has second entry equal to the negative of its first entry. Here $\mathbf{b} = (2, 0, 0)$ has $0 \neq -2$, so $\mathbf{b}$ is not in the column space of $A$. Equivalently, row reduction of $[A \mid \mathbf{b}]$ produces a contradictory row.

**(b)** Reducing $[A \mid \mathbf{b}]$ gives the unique solution $\mathbf{x} = (-26, 13, -7, 4)$. Hence

$$\mathbf{b} = -26\begin{bmatrix} 1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + 13\begin{bmatrix} 2 \\ 1 \\ 2 \\ 1 \end{bmatrix} - 7\begin{bmatrix} 0 \\ 2 \\ 1 \\ 2 \end{bmatrix} + 4\begin{bmatrix} 1 \\ 1 \\ 3 \\ 2 \end{bmatrix} = \begin{bmatrix} 4 \\ 3 \\ 5 \\ 7 \end{bmatrix}.$$
