---
id: "alin-npc-lk-07-q31"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 20
question_label: "B7"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 15-16)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 15-16)"
has_diagram: false
---

## Problem

7. A dan B saling similar. B dan C saling similar, maka $det(A) = det(C)$.

Benar/Salah

Alasan/penjelasan:

## Hint

Chain the two similarities and use that similar matrices have equal determinants.

## Solution

**Benar.** Similarity is transitive: if $A = QBQ^{-1}$ and $B = PCP^{-1}$ for invertible $Q, P$, then
$$A = Q(PCP^{-1})Q^{-1} = (QP)C(QP)^{-1},$$
so $A$ is similar to $C$. Similar matrices have equal determinants (see the proof that $\det(XYX^{-1}) = \det(X)\det(Y)\det(X)^{-1} = \det(Y)$), hence
$$\det(A) = \det(B) = \det(C).$$

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 15-16), bobot 5: BENAR. $A$ dan $B$ similar maka terdapat matriks $Q$ yang mempunyai invers dan $A = QBQ^{-1}$. $B$ dan $C$ similar maka terdapat matriks $P$ yang mempunyai invers dan $B = PCP^{-1}$. Maka $A = QBQ^{-1} = Q(PCP^{-1})Q^{-1} = (QP)C(PQ)^{-1}$, sehingga $\det(A) = \det(QP)\det(C)\det(PQ)^{-1} = \det(C)$.