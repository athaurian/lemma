---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 2
question_label: "Tentukan basis"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Photographed slide page with handwritten annotations. The printed part works the column space, and the handwriting adds the row space."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan basis dari $\operatorname{Coll}(A)$ dan basis dari $\operatorname{Row}(A)$ untuk

$$A=\begin{bmatrix}0&1&0\\0&0&1\end{bmatrix}.$$

Menentukan basis berarti memilih himpunan bebas linear maksimal dari kolom-kolom $A$.

## Hint

A basis is a maximal linearly independent subset. Drop any vector that is already a linear combination of the others, then check that the survivors are independent.

## Solution

The columns of $A$ are $(0,0)$, $(1,0)$, and $(0,1)$. The zero vector is always dependent, so it can be dropped:

$$\operatorname{Coll}(A)=\operatorname{span}\{(0,0),(1,0),(0,1)\}=\operatorname{span}\{(1,0),(0,1)\}=\mathbb{R}^2.$$

The two surviving columns are independent, hence

$$\text{Basis } \operatorname{Coll}(A)=\{(1,0),(0,1)\}.$$

The rows of $A$ are $(0,1,0)$ and $(0,0,1)$, which are independent, hence

$$\operatorname{Row}(A)=\operatorname{span}\{(0,1,0),(0,0,1)\}=\{(0,a,b): a,b\in\mathbb{R}\},$$

the $yz$-plane in $\mathbb{R}^3$, with

$$\text{Basis } \operatorname{Row}(A)=\{(0,1,0),(0,0,1)\}.$$

Here $\operatorname{rank}(A)=2$ and $\operatorname{nulitas}(A)=1$, since $(1,0,0)$ spans the null space.
