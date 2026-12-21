---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q107"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 47
question_label: "47"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(D)$'
  - key: "b"
    text: '$\operatorname{Rank}(D) = \operatorname{rank}(P)$'
  - key: "c"
    text: 'Matriks $D$ bersifat tunggal'
  - key: "d"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(P)$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected."
---

## Problem

$A_{n \times n}$ dapat didiagonalkan oleh $P$ menjadi matriks $D$, maka...

a. $\operatorname{Rank}(A) = \operatorname{rank}(D)$

b. $\operatorname{Rank}(D) = \operatorname{rank}(P)$

c. Matriks $D$ bersifat tunggal

d. $\operatorname{Rank}(A) = \operatorname{rank}(P)$

## Hint

$A = PDP^{-1}$ with $P$ invertible, and the rank of the diagonal matrix counts its nonzero eigenvalues.

## Solution

$A = PDP^{-1}$ with $P$ invertible, so multiplication by $P$ or $P^{-1}$ preserves rank:

$$\operatorname{rank}(A) = \operatorname{rank}(D).$$

So **a** is correct.

- b. is false: $\operatorname{rank}(P) = n$ while $D$ can be singular.
- c. is false: the diagonal entries of $D$ can be permuted.
- d. is false in general: $P$ is invertible while $A$ may not be.

The answer is **a**.
