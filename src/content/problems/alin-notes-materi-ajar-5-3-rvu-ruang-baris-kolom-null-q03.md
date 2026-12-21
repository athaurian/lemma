---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 3
question_label: "Tentukan basis Coll(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Photographed slide page with handwritten annotations. The basis printed on the slide is accepted after a SymPy check."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan basis $\operatorname{Coll}(A)$ untuk

$$A=\begin{bmatrix}5&0&10\\0&0&0\\0&2&6\end{bmatrix}.$$

Basis adalah himpunan bebas linear maksimal dari kolom-kolom $A$.

## Hint

Write the columns, look for a column that is a linear combination of the others, and remove it. Then confirm that the remaining columns are independent.

## Solution

The columns of $A$ are

$$c_1=\begin{bmatrix}5\\0\\0\end{bmatrix},\qquad c_2=\begin{bmatrix}0\\0\\2\end{bmatrix},\qquad c_3=\begin{bmatrix}10\\0\\6\end{bmatrix}.$$

The third column is a linear combination of the first two:

$$c_3=\begin{bmatrix}10\\0\\6\end{bmatrix}=2\begin{bmatrix}5\\0\\0\end{bmatrix}+3\begin{bmatrix}0\\0\\2\end{bmatrix}=2c_1+3c_2.$$

So $c_3$ adds nothing to the span, and $c_1$ and $c_2$ are independent because they are nonzero vectors with disjoint nonzero positions. Therefore

$$\operatorname{Coll}(A)=\operatorname{span}\{c_1,c_2,c_3\}=\operatorname{span}\{(5,0,0),(0,0,2)\},$$

with basis

$$\text{Basis } \operatorname{Coll}(A)=\{(5,0,0),(0,0,2)\}.$$

The rank is $2$. The row space also has dimension $2$, and the null space has dimension $3-2=1$.
