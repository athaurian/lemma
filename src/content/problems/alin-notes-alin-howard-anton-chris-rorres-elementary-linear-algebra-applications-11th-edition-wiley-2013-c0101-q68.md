---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ and $B$ be the following partitioned matrices.

$$A = \begin{bmatrix} 1 & 0 & 2 & 1 & 4 \\ 4 & 1 & 0 & 3 & 1 \\ 0 & -3 & 4 & 2 & -2 \end{bmatrix} = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$

$$B = \begin{bmatrix} 3 & 0 \\ 2 & 1 \\ 4 & 1 \\ 0 & 3 \\ 2 & 5 \end{bmatrix} = \begin{bmatrix} B_1 \\ B_2 \end{bmatrix}$$

Partitioned matrices can be multiplied by the row-column rule just as if the matrix entries were numbers provided that the sizes of all matrices are such that the necessary operations can be performed. Thus, for example, if $A$ is partitioned into a $2 \times 2$ matrix and $B$ into a $2 \times 1$ matrix, then

$$AB = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_1 \\ B_2 \end{bmatrix} = \begin{bmatrix} A_{11}B_1 + A_{12}B_2 \\ A_{21}B_1 + A_{22}B_2 \end{bmatrix} \qquad (*)$$

provided that the sizes are such that $AB$, the two sums, and the four products are all defined.

(a) Confirm that the sizes of all matrices are such that product $AB$ can be obtained using Formula $(*)$.

(b) Confirm that the result obtained using Formula $(*)$ agrees with that obtained using ordinary matrix multiplication.

## Hint

Choose a partition of the rows of $A$ and of the columns of $A$ that matches a partition of $B$: the columns of $A$ split into groups exactly as the rows of $B$ do. Check each block product separately.

## Solution

Take $A$ partitioned after the first row and after the third column, so that

$$A_{11} = \begin{bmatrix} 1 & 0 & 2 \end{bmatrix}, \quad A_{12} = \begin{bmatrix} 1 & 4 \end{bmatrix}, \quad A_{21} = \begin{bmatrix} 4 & 1 & 0 \\ 0 & -3 & 4 \end{bmatrix}, \quad A_{22} = \begin{bmatrix} 3 & 1 \\ 2 & -2 \end{bmatrix},$$

and partition $B$ after its third row:

$$B_1 = \begin{bmatrix} 3 & 0 \\ 2 & 1 \\ 4 & 1 \end{bmatrix}, \qquad B_2 = \begin{bmatrix} 0 & 3 \\ 2 & 5 \end{bmatrix}.$$

(a) The column partition of $A$ is $3 + 2$, matching the row partition of $B$, which is $3 + 2$. The products have sizes $A_{11}B_1$: $(1 \times 3)(3 \times 2) = 1 \times 2$, $A_{12}B_2$: $(1 \times 2)(2 \times 2) = 1 \times 2$, $A_{21}B_1$: $(2 \times 3)(3 \times 2) = 2 \times 2$ and $A_{22}B_2$: $(2 \times 2)(2 \times 2) = 2 \times 2$. Both sums are defined and give a $3 \times 2$ matrix, the size of $AB$.

(b) The block products are

$$A_{11}B_1 = \begin{bmatrix} 11 & 2 \end{bmatrix}, \quad A_{12}B_2 = \begin{bmatrix} 8 & 23 \end{bmatrix},$$

$$A_{21}B_1 = \begin{bmatrix} 14 & 1 \\ 10 & 1 \end{bmatrix}, \quad A_{22}B_2 = \begin{bmatrix} 2 & 14 \\ -4 & -4 \end{bmatrix}.$$

By Formula $(*)$,

$$AB = \begin{bmatrix} 11 + 8 & 2 + 23 \\ 14 + 2 & 1 + 14 \\ 10 - 4 & 1 - 4 \end{bmatrix} = \begin{bmatrix} 19 & 25 \\ 16 & 15 \\ 6 & -3 \end{bmatrix}.$$

Ordinary matrix multiplication of the full matrices gives the same result,

$$AB = \begin{bmatrix} 1 \cdot 3 + 0 \cdot 2 + 2 \cdot 4 + 1 \cdot 0 + 4 \cdot 2 & 1 \cdot 0 + 0 \cdot 1 + 2 \cdot 1 + 1 \cdot 3 + 4 \cdot 5 \\ 4 \cdot 3 + 1 \cdot 2 + 0 \cdot 4 + 3 \cdot 0 + 1 \cdot 2 & 4 \cdot 0 + 1 \cdot 1 + 0 \cdot 1 + 3 \cdot 3 + 1 \cdot 5 \\ 0 \cdot 3 - 3 \cdot 2 + 4 \cdot 4 + 2 \cdot 0 - 2 \cdot 2 & 0 \cdot 0 - 3 \cdot 1 + 4 \cdot 1 + 2 \cdot 3 - 2 \cdot 5 \end{bmatrix} = \begin{bmatrix} 19 & 25 \\ 16 & 15 \\ 6 & -3 \end{bmatrix}.$$

So the two methods agree.
