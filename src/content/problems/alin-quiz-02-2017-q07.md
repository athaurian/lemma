---
id: "alin-quiz-02-2017-q07"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 7
question_label: "III.1"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

1. [5] $M_{n \times n}$ adalah ruang vektor yang terdiri atas semua matriks berordo n x n. Jika $\vec{u} = A$ dan $\vec{v} = B$ merupakan matriks-matriks di $M_{n \times n}$, maka definisi hasil kali dalam antara 2 vektor tersebut adalah $\langle \vec{u}, \vec{v} \rangle = \operatorname{trace}(A^T B)$. Hitung panjang matriks $A = \begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix}$ di ruang hasil kali dalam tersebut.

## Hint

The norm induced by this inner product is $\|A\| = \sqrt{\langle A, A\rangle} = \sqrt{\operatorname{trace}(A^T A)}$. Compute $A^T A$ first.

## Solution

Since $A$ is symmetric, $A^T A = A^2$:

$$A^T A = \begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 2 & 4 \end{bmatrix}.$$

The trace is the sum of the diagonal entries, $5 + 4 = 9$, so

$$\|A\| = \sqrt{\langle A, A \rangle} = \sqrt{\operatorname{trace}(A^T A)} = \sqrt{9} = 3.$$

## Rubric Notes

Printed computation (verbatim from the rubric, math in KaTeX):

$$\|A\| = \sqrt{\langle A, A\rangle} = \sqrt{\operatorname{trace}(A^T A)} = \sqrt{\operatorname{trace}\left(\begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 2 & 0 \end{bmatrix}\right)} = \sqrt{\operatorname{trace}\begin{bmatrix} 5 & 2 \\ 2 & 4 \end{bmatrix}} = \sqrt{9} = 3$$

Point weight printed in the source: [5]. Re-checked with SymPy: $\operatorname{trace}(A^T A) = 9$ and $\|A\| = 3$.
