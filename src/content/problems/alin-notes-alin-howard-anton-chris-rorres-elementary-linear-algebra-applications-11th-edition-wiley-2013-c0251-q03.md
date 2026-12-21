---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 3
question_label: "4.7 Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether $\mathbf{b}$ is in the column space of $A$, and if so, express $\mathbf{b}$ as a linear combination of the column vectors of $A$.

(a) $A = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 3 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} -1 \\ 0 \\ 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -1 & 1 \\ 9 & 3 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 5 \\ 1 \\ -1 \end{bmatrix}$

## Hint

$\mathbf{b}$ lies in the column space exactly when $A\mathbf{x} = \mathbf{b}$ is consistent, so row reduce the augmented matrix $[A \mid \mathbf{b}]$.

## Solution

**(a)** Reduce the augmented matrix:

$$\begin{bmatrix} 1 & 1 & 2 & \mid & -1 \\ 1 & 0 & 1 & \mid & 0 \\ 2 & 1 & 3 & \mid & 2 \end{bmatrix} \to \begin{bmatrix} 1 & 1 & 2 & \mid & -1 \\ 0 & -1 & -1 & \mid & 1 \\ 0 & -1 & -1 & \mid & 4 \end{bmatrix} \to \begin{bmatrix} 1 & 1 & 2 & \mid & -1 \\ 0 & -1 & -1 & \mid & 1 \\ 0 & 0 & 0 & \mid & 3 \end{bmatrix}$$

The last row is $0 = 3$, so the system is inconsistent and $\mathbf{b}$ is not in the column space of $A$.

**(b)** Reducing $[A \mid \mathbf{b}]$ gives the unique solution $\mathbf{x} = (1, -3, 1)$. Hence

$$\mathbf{b} = 1\begin{bmatrix} 1 \\ 9 \\ 1 \end{bmatrix} - 3\begin{bmatrix} -1 \\ 3 \\ 1 \end{bmatrix} + 1\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \\ -1 \end{bmatrix}.$$
