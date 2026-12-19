---
id: "dm2-postclass-quiz-07-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 2
question_label: "2B"
points: 24
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
---

## Problem

Untuk soal nomor 1 sampai nomor 3, gunakan relasi $R$ dan $S$ yang direpresentasikan oleh matriks $M_R$ dan $M_S$ berikut ini:

$$M_R = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} \qquad \text{dan} \qquad M_S = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

Tentukan apakah relasi $R$ dan $S$ memiliki sifat-sifat berikut ini, isi dengan Ya atau Tidak.

| Relasi | Refleksif | Irrefleksif | Simetri | Asimetri | Antisimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $R$ |  |  |  |  |  |  |
| $S$ |  |  |  |  |  |  |

## Hint

Read each property off the matrix: reflexive and irreflexive concern the diagonal, symmetric and antisymmetric concern pairs of entries mirrored across the diagonal, asymmetric means antisymmetric with an all-zero diagonal, and transitive means every path of length two is shortcut by an edge.

## Solution

Checking the six properties for each relation:

| Relasi | Refleksif | Irrefleksif | Simetri | Asimetri | Antisimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $R$ | Tidak | Ya | Ya | Tidak | Tidak | Tidak |
| $S$ | Tidak | Tidak | Ya | Tidak | Tidak | Tidak |

Reasons:

- Refleksif: both have a zero on the diagonal, for example $(R)_{11} = 0$ and $(S)_{11} = 0$.
- Irrefleksif: $R$ has an all-zero diagonal. Meanwhile $S$ has $(S)_{22} = 1$.
- Simetri: both matrices are symmetric, since each equals its transpose.
- Asimetri: both contain a pair and its reverse, for example $(1,2)$ and $(2,1)$.
- Antisimetri: the same mutual pair violates antisymmetry.
- Transitif: $(1,2), (2,1) \in R$ but $(1,1) \notin R$. Also $(1,2), (2,3) \in S$ but $(1,3) \notin S$.

## Rubric Notes

Point weight printed in the source: 24 points.

Official solution, verbatim (the two rows of the answer table):

|  | Refleksif | Irrefleksif | Simetri | Asimetri | Antisimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $R$ | Tidak | Ya | Ya | Tidak | Tidak | Tidak |
| $S$ | Tidak | Tidak | Ya | Tidak | Tidak | Tidak |
