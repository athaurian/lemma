---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 6
question_label: "Contoh 22"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 12)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Worked example with the conclusions printed on the slide. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 22:

$$B=\begin{bmatrix}1&2&3\\6&1&5\\2&1&4\end{bmatrix},\qquad \text{ebt}(B)=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}$$

Tentukan $\operatorname{Coll}(B)$, $\operatorname{Row}(B)$, dan $\operatorname{Null}(B)$, serta jelaskan mengapa $B$ mempunyai invers.

## Hint

When the reduced echelon form is the identity, every column is a pivot column and every row is a nonzero row. Use that to read off all three spaces, and recall what a trivial null space means for invertibility.

## Solution

Because $\text{ebt}(B)=I_3$, the matrix $B$ is row equivalent to the identity, so it has full rank $3$ and is invertible. Indeed

$$\det(B)=1(1\cdot4-5\cdot1)-2(6\cdot4-5\cdot2)+3(6\cdot1-1\cdot2)=-1-28+12=-17\neq0.$$

- Column space: the three columns are linearly independent, so they span $\mathbb{R}^3$, that is, $\operatorname{Coll}(B)=\mathbb{R}^3$.
- Row space: the three rows are linearly independent, so $\operatorname{Row}(B)=\mathbb{R}^3$.
- Null space: $Bx=0$ has only the trivial solution, so $\operatorname{Null}(B)=\{\mathbf{0}\}$.

Hence every row and every column of $B$ forms a basis of its space, $\operatorname{Coll}(B)=\operatorname{Row}(B)=\mathbb{R}^3$, and the rank is $3$ with nullity $0$.
