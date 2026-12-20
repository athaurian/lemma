---
id: "alin-uas-pilgan-uas-alin-20-21-1-q46"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 46
question_label: "46"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Null}(A) = \{0\}$'
  - key: "b"
    text: 'Himpunan kolom-kolom $A$ merupakan basis ortogonal'
  - key: "c"
    text: '$\operatorname{Null}(A)$ ortogonal komplemen dengan $\operatorname{Null}(A^T)$'
  - key: "d"
    text: '$\operatorname{Row}(A^T) = \operatorname{Row}(A)$'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ adalah matriks $n \times n$ yang mempunyai inverse, maka pernyataan berikut BENAR, **kecuali**...

## Hint

An invertible matrix has full rank. Its columns form a basis, but a basis need not be orthogonal.

## Solution

$A$ is invertible, so $\operatorname{rank}(A) = n$.

- **a** is true: $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
- **b** is false in general: the $n$ columns are linearly independent, so they form a basis of $R^n$, but they need not be mutually orthogonal. Example: $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is invertible and its columns are not orthogonal.
- **c** is true in the intended sense: $\operatorname{Null}(A) = \operatorname{Null}(A^T) = \{\mathbf{0}\}$, and vectors of the two spaces are trivially orthogonal to each other (each is zero). Note that $\{\mathbf{0}\}$ is not the orthogonal complement of $\{\mathbf{0}\}$ in the strict set sense ($\{\mathbf{0}\}^\perp = R^n$), so the option is loosely worded.
- **d** is true: $\operatorname{Row}(A^T) = \operatorname{Col}(A) = R^n$ and $\operatorname{Row}(A) = R^n$ since $A$ has full rank.

The answer is **b**.
