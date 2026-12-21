---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 10
question_label: "Mencari basis Row(A) dan Coll(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 38-40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$

Tentukan basis $\operatorname{Row}(A)$ dan basis $\operatorname{Coll}(A)$.

## Hint

Reduce $A$ to reduced row echelon form. The nonzero rows of the reduced form give a basis of the row space. The pivot columns tell you which columns of the original $A$ give a basis of the column space.

## Solution

**Reduction.** Apply row operations to $A$:

$$A \to \begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 4 \end{bmatrix} \to \cdots \to \begin{bmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix} = EBT(A).$$

For example, $R_3 \leftarrow R_3 - 10R_1$ gives the zero row, and then eliminating the entries above the pivots gives the displayed matrix. The pivots are in columns $1, 2, 3$.

**Basis of Row(A).** The row space is unchanged by row operations, and the nonzero rows of the reduced form are independent, hence

$$\operatorname{Basis Row}(A) = \{(1, 0, 0, -1), (0, 1, 0, 2), (0, 0, 1, 3)\}.$$

Equivalently, these are three independent rows of $A$ that span the same space as all four rows.

**Basis of Coll(A).** The pivot columns of $EBT(A)$ are columns $1, 2, 3$, so the corresponding columns of the original matrix form a basis:

$$\operatorname{Basis Coll}(A) = \left\{\begin{bmatrix} 1 \\ 4 \\ 10 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 10 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \\ 10 \\ 0 \end{bmatrix}\right\}.$$

The fourth column is not in this basis because it is a non-pivot column: in fact it is a linear combination of the first three (its relation is read from the reduced form as $4 = -1$ in the first row, $2$ in the second, $3$ in the third, that is, $\mathbf{c}_4 = -\mathbf{c}_1 + 2\mathbf{c}_2 + 3\mathbf{c}_3$).

Both bases have three vectors, so $\operatorname{rank}(A) = 3$.
