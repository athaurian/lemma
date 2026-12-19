---
id: "dm2-postclass-quiz-07-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-a"
question_number: 2
question_label: "2A"
points: 18
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
  - "The rubric's S row prints 'tidak' in lowercase for the Simetri and Asimetri cells."
---

## Problem

Untuk soal nomor 1 sampai nomor 3, gunakan relasi $R$ dan $S$ yang direpresentasikan oleh matriks $M_R$ dan $M_S$ berikut ini:

$$M_R = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix} \qquad \text{dan} \qquad M_S = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{pmatrix}$$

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
| $R$ | Ya | Tidak | Tidak | Tidak | Ya | Tidak |
| $S$ | Tidak | Tidak | Tidak | Tidak | Ya | Ya |

Reasons:

- Refleksif: $R$ has $1$ everywhere on the diagonal, while $(S)_{33} = 0$.
- Irrefleksif: $R$ has diagonal ones, and $(S)_{22} = 1$.
- Simetri: $(1,2) \in R$ but $(2,1) \notin R$. Also $(2,1) \in S$ but $(1,2) \notin S$.
- Asimetri: both matrices have a diagonal $1$ ($R$: all three diagonal entries, $S$: $(2,2)$), and asymmetry forbids $a\,R\,a$.
- Antisimetri: in both matrices no off-diagonal pair occurs in both directions.
- Transitif: $(1,2), (2,3) \in R$ but $(1,3) \notin R$. For $S$, every composite pair is again in $S$.

## Rubric Notes

Point weight printed in the source: 18 points.

Official solution, verbatim (the two rows of the answer table):

|  | Refleksif | Irrefleksif | Simetri | Asimetri | Antisimetri | Transitif |
| --- | --- | --- | --- | --- | --- | --- |
| $R$ | Ya | Tidak | Tidak | Tidak | Ya | Tidak |
| $S$ | Tidak | Tidak | tidak | tidak | Ya | Ya |
