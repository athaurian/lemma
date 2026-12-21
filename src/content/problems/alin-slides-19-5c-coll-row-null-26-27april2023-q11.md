---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 11
question_label: "Menentukan Basis Coll(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 41-43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A = \begin{bmatrix} -2 & -5 & 8 & 0 & -17 \\ 1 & 3 & -5 & 1 & 5 \\ 3 & 11 & -19 & 7 & 1 \\ 1 & 7 & -13 & 5 & -3 \end{bmatrix}.$$

Tentukan basis $\operatorname{Coll}(A)$ dan basis $\operatorname{Row}(A)$.

## Hint

Reduce $A$ to reduced row echelon form. The pivot columns of the reduced matrix index the columns of $A$ that form a basis of $\operatorname{Coll}(A)$, and the nonzero rows of the reduced matrix form a basis of $\operatorname{Row}(A)$.

## Solution

**Reduction.** Row-reducing $A$ gives

$$EBT(A) = \begin{bmatrix} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & 0 & 0 & 1 & -5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

The pivots are in columns $1$, $2$ and $4$.

**Basis of Coll(A).** Take the columns of $A$ with the pivot indices:

$$\operatorname{Basis Coll}(A) = \{\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_4\} = \left\{\begin{bmatrix} -2 \\ 1 \\ 3 \\ 1 \end{bmatrix}, \begin{bmatrix} -5 \\ 3 \\ 11 \\ 7 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 7 \\ 5 \end{bmatrix}\right\}.$$

The remaining columns are combinations of these: from the reduced matrix, $\mathbf{c}_3 = \mathbf{c}_1 - 2\mathbf{c}_2$ and $\mathbf{c}_5 = \mathbf{c}_1 + 3\mathbf{c}_2 - 5\mathbf{c}_4$.

**Basis of Row(A).** The nonzero rows of $EBT(A)$ span the same row space as the rows of $A$:

$$\operatorname{Basis Row}(A) = \{(1, 0, 1, 0, 1), (0, 1, -2, 0, 3), (0, 0, 0, 1, -5)\}.$$

Both bases have three vectors, so $\operatorname{rank}(A) = 3$.
