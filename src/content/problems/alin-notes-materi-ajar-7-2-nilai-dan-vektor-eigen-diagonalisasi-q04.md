---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 4
question_label: "24a"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

24a. Diketahui $A$ dapat didiagonalkan.

Apakah terdapat basis dari $R^n$ yang terdiri atas vektor-vektor eigen dari $A$?

## Hint

Write the definition of diagonalizability as $P^{-1}AP = D$ and look at the columns of $P$. An invertible matrix has linearly independent, nonzero columns.

## Solution

Ya.

Because $A$ can be diagonalized, there is an invertible matrix $P$ such that

$$P^{-1}AP = D = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n).$$

Multiplying by $P$ on the left gives $AP = PD$. Comparing the $j$-th columns of both sides,

$$A\mathbf{p}_j = \lambda_j \mathbf{p}_j \qquad (j = 1, 2, \dots, n),$$

where $\mathbf{p}_j$ is the $j$-th column of $P$. Since $P$ is invertible, its columns are nonzero and linearly independent, so they are eigenvectors of $A$ and form a basis of $R^n$. This matches the handwritten note on the slide: "Ya, karena $P$ kolomnya terdiri dari vektor-vektor eigen dari $A$."
