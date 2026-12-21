---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 2
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1: vektor nol dan nilai eigen nol

a. Mengapa disyaratkan vektor eigen tidak boleh nol?

b. Apakah nilai eigen bisa bernilai nol?

## Hint

For part (a), substitute $v = 0$ into $Av = \lambda v$ and see what is left to say. For part (b), think of a matrix that is not invertible.

## Solution

**a.** If $v = 0$, then $Av = 0 = \lambda \cdot 0$ for every scalar $\lambda$ and every matrix $A$. The equation $Av = \lambda v$ is then satisfied trivially and carries no information about $A$ or about $\lambda$. Requiring $v \neq 0$ is what makes the equation select a special direction of $A$.

The printed answer on the slide says: "Misalkan vektor $v = 0$, maka untuk semua matriks $A_{n\times n}$, dan skalar $\lambda$ berlaku $Ax = \lambda x$, maka tidak memberikan informasi yang berarti yang diberikan oleh persamaan tersebut." (The slide writes $Ax = \lambda x$ where it means $Av = \lambda v$.)

**b.** Yes, an eigenvalue may be $0$. What must be nonzero is the eigenvector. For example

$$A = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$$

has eigenvalue $0$ with eigenvector $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

The printed answer says: "Nilai eigen bisa nol. Jika matriks memiliki nilai eigen nol maka matriks tersebut tidak mempunyi inverse."

That is correct: $0$ is an eigenvalue of $A$ exactly when there is a nonzero $v$ with $Av = 0$, that is, exactly when the null space of $A$ is nontrivial, which is exactly when $A$ is not invertible.
