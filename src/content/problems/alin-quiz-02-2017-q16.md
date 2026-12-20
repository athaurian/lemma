---
id: "alin-quiz-02-2017-q16"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-02-2017-kelas-b"
question_number: 7
question_label: "III.1"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
  - 'The rubric writes the norm as \|A\| although the statement names the matrix B. See the Verification Note in Rubric Notes.'
---

## Problem

1. [5] $M_{n \times n}$ adalah ruang vektor yang terdiri atas semua matriks berordo n x n. Jika $\vec{u} = A$ dan $\vec{v} = B$ merupakan matriks-matriks di $M_{n \times n}$, maka definisi hasil kali dalam antara 2 vektor tersebut adalah $\langle \vec{u}, \vec{v} \rangle = \operatorname{trace}(A^T B)$. Hitung panjang matriks $B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ di ruang hasil kali dalam tersebut.

## Hint

The norm induced by this inner product is $\|B\| = \sqrt{\langle B, B\rangle} = \sqrt{\operatorname{trace}(B^T B)}$. Compute $B^T B$ first.

## Solution

Since $B$ is symmetric, $B^T B = B^2$:

$$B^T B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} 5 & 5 \\ 5 & 10 \end{bmatrix}.$$

The trace is $5 + 10 = 15$, so

$$\|B\| = \sqrt{\langle B, B \rangle} = \sqrt{\operatorname{trace}(B^T B)} = \sqrt{15}.$$

## Rubric Notes

Printed computation (verbatim from the rubric, math in KaTeX):

$$\|A\| = \sqrt{\langle A, A\rangle} = \sqrt{\operatorname{trace}(A^T A)} = \sqrt{\operatorname{trace}\left(\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}\right)} = \sqrt{\operatorname{trace}\begin{bmatrix} 5 & 5 \\ 5 & 10 \end{bmatrix}} = \sqrt{15}$$

[Verification Note: The rubric labels the matrix $A$ while the problem names it $B$. SymPy confirms $\operatorname{trace}(B^T B) = 15$, so $\|B\| = \sqrt{15}$.]

Point weight printed in the source: [5].
