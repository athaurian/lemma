---
id: "alin-uas-jawab-pg-uas-1-q46"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 46
question_label: "46"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Null}(A) = \\{\\mathbf{0}\\}$"
  - key: "b"
    text: "Himpunan kolom-kolom $A$ merupakan basis ortogonal"
  - key: "c"
    text: "$\\operatorname{Null}(A)$ ortogonal komplemen dengan $\\operatorname{Null}(A^T)$"
  - key: "d"
    text: "$\\operatorname{Row}(A^T) = \\operatorname{Row}(A)$"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
has_diagram: false
audit_notes:
  - "No key marking. Statement c is also false as printed (for invertible A both null spaces are {0}, which is not the orthogonal complement of itself), but b is the intended exception."
---

## Problem

$A$ adalah matriks $n \times n$ yang mempunyai inverse, maka pernyataan berikut BENAR, **kecuali**...

a. $\operatorname{Null}(A) = \{\mathbf{0}\}$

b. Himpunan kolom-kolom $A$ merupakan basis ortogonal

c. $\operatorname{Null}(A)$ ortogonal komplemen dengan $\operatorname{Null}(A^T)$

d. $\operatorname{Row}(A^T) = \operatorname{Row}(A)$

## Hint

The columns of an invertible matrix form a basis, but not necessarily an orthogonal one.

## Solution

The answer is **b**. For invertible $A$ its columns are a basis of $R^n$, but they need not be orthogonal: $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is invertible and its columns are not orthogonal. The other statements hold for invertible $A$: $\operatorname{Null}(A) = \operatorname{Null}(A^T) = \{\mathbf{0}\}$ (a), $\operatorname{Row}(A^T) = \operatorname{Col}(A) = R^n = \operatorname{Row}(A)$ (d).

## Rubric Notes

Source markings: no highlight, the saved answer is c.
