---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 6
question_label: "25"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

25. $A$ dapat didiagonalisasi menjadi $D$ oleh $P$.

sebutkan:

a. semua nilai eigen $A$

b. himpunan vektor-vektor eigen yang membentuk basis $R^n$?

## Hint

Use $A = PDP^{-1}$. The eigenvalues of a diagonal matrix are its diagonal entries, and the eigenvector for the $j$-th diagonal entry is the $j$-th column of $P$.

## Solution

Since $A$ is diagonalized by $P$, we have $P^{-1}AP = D$, equivalently $A = PDP^{-1}$.

a. The eigenvalues of $A$ are the diagonal entries of $D$. $A$ is similar to $D$, and similar matrices have the same characteristic polynomial, hence the same eigenvalues. A diagonal matrix has exactly its diagonal entries as eigenvalues, so if $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ then the eigenvalues of $A$ are $\lambda_1, \dots, \lambda_n$. In short: look at the main diagonal of $D$.

b. The set of eigenvectors is the set of columns of $P$. From $AP = PD$, the $j$-th column satisfies $A\mathbf{p}_j = \lambda_j \mathbf{p}_j$, and $P$ is invertible, so its columns are linearly independent and form a basis of $R^n$. In short: look at the columns of $P$.
