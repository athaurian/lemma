---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 4
question_label: "Coll(A), Row(A), Null(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} 1 & 10 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad A^{T} = \begin{bmatrix} 1 & 0 \\ 10 & 0 \\ 0 & 1 \end{bmatrix}.$$

Tentukan:

- $\operatorname{Coll}(A) = \ldots$
- $\operatorname{Row}(A) = \ldots$
- $\operatorname{Null}(A) = \ldots$

dan

- $\operatorname{Coll}(A^{T}) = \ldots$
- $\operatorname{Row}(A^{T}) = \ldots$
- $\operatorname{Null}(A^{T}) = \ldots$

## Hint

$\operatorname{Coll}(A)$ is the span of the columns of $A$ and $\operatorname{Row}(A)$ the span of its rows. Transposing swaps the two: $\operatorname{Coll}(A^{T}) = \operatorname{Row}(A)$ and $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$.

## Solution

**For $A$.** The columns are $(1, 0)$, $(10, 0)$, $(0, 1)$, so

$$\operatorname{Coll}(A) = \operatorname{span}\{(1, 0), (10, 0), (0, 1)\} = \mathbb{R}^{2}.$$

The rows are $(1, 10, 0)$ and $(0, 0, 1)$, so

$$\operatorname{Row}(A) = \operatorname{span}\{(1, 10, 0), (0, 0, 1)\} = \{(a, 10a, b) : a, b \in \mathbb{R}\} \subseteq \mathbb{R}^{3}.$$

For the null space, $A\mathbf{x} = 0$ gives $x_1 + 10x_2 = 0$ and $x_3 = 0$, which forces

$$\operatorname{Null}(A) = \operatorname{span}\{(-10, 1, 0)\} \subseteq \mathbb{R}^{3}.$$

**For $A^{T}$.** Since $(A^{T})^{T} = A$, transposition gives

$$\operatorname{Coll}(A^{T}) = \operatorname{Row}(A) = \{(a, 10a, b) : a, b \in \mathbb{R}\}, \qquad \operatorname{Row}(A^{T}) = \operatorname{Coll}(A) = \mathbb{R}^{2}.$$

Finally, $A^{T}\mathbf{y} = 0$ with $\mathbf{y} = (y_1, y_2)^{T}$ reads $y_1 = 0$, $10y_1 = 0$, $y_2 = 0$, so

$$\operatorname{Null}(A^{T}) = \{\mathbf{0}\} \subseteq \mathbb{R}^{2}.$$

This is consistent with the rank-nullity relation: $A$ has rank $2$ and $3$ columns, so its nullity is $1$, while $A^{T}$ has rank $2$ and $2$ columns, so its nullity is $0$.
