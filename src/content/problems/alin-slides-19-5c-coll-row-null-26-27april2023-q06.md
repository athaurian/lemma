---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 6
question_label: "Row(A), Coll(A), Null(A): A mempunyai inverse"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 20-21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan $\operatorname{Row}(A)$, $\operatorname{Coll}(A)$, dan $\operatorname{Null}(A)$ untuk:

a. $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$

c. $A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ dengan $A$ mempunyai inverse

## Hint

If $A_{n \times n}$ is invertible, its rows are $n$ independent vectors in $\mathbb{R}^{n}$ and so are its columns. For the null space, multiply $A\mathbf{x} = \mathbf{0}$ by $A^{-1}$.

## Solution

**The invertible case.** Let $A$ be $n \times n$ with inverse. Since $A$ is invertible, $\operatorname{rank}(A) = n$.

- The $n$ rows are independent in $\mathbb{R}^{n}$, so they span it: $\operatorname{Row}(A) = \mathbb{R}^{n}$.
- The $n$ columns are independent in $\mathbb{R}^{n}$, so they span it: $\operatorname{Coll}(A) = \mathbb{R}^{n}$.
- If $A\mathbf{x} = \mathbf{0}$, then $\mathbf{x} = A^{-1}A\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$. Hence $\operatorname{Null}(A) = \{\mathbf{0}\}$.
- Consequently $\operatorname{rank}(A) = n$ and $\operatorname{nulitas}(A) = 0$.

**a.** $A = I_3$ is invertible, so

$$\operatorname{Row}(A) = \operatorname{Coll}(A) = \mathbb{R}^{3}, \qquad \operatorname{Null}(A) = \{\mathbf{0}\}.$$

**b.** Expanding along the first row,

$$\det(A) = 1(1\cdot 0 - 0\cdot 0) - 1(1\cdot 0 - 0\cdot 1) + 1(1\cdot 0 - 1\cdot 1) = -1 \neq 0,$$

so this $A$ is invertible too, and again

$$\operatorname{Row}(A) = \operatorname{Coll}(A) = \mathbb{R}^{3}, \qquad \operatorname{Null}(A) = \{\mathbf{0}\}.$$

**c.** By hypothesis the matrix $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ has an inverse, so the same conclusion applies:

$$\operatorname{Row}(A) = \operatorname{Coll}(A) = \mathbb{R}^{3}, \qquad \operatorname{Null}(A) = \{\mathbf{0}\}.$$
