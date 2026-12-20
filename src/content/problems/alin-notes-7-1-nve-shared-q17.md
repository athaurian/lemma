---
id: "alin-notes-7-1-nve-shared-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 17
question_label: "Soal: B/S berikan alasan"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Soal: B/S berikan alasan

1. $E_k = \operatorname{Null}(kA)$
2. Matriks $A$ memiliki nilai eigen nol, maka matriks tersebut mempunyai baris nol.
3. Matriks $A$ mempunyai nilai eigen nol; maka EBT$(A)$ mempunyai baris nol.
4. $x$ dan $y$ adalah vektor-vektor eigen $A$ yang bersesuaian dengan nilai eigen $k$, maka $x = y$.
5. $\lambda_1$ dan $\lambda_2$ adalah nilai-nilai eigen $A$, maka $\det(A - \lambda_1 I) = \det(A - \lambda_2 I)$

## Hint

Test each statement against a definition or a small counterexample. Remember $E_k = \operatorname{Null}(A - kI)$.

## Solution

**1. SALAH.** By definition $E_k = \operatorname{Null}(A - kI)$, not $\operatorname{Null}(kA)$. For $k \neq 0$, $\operatorname{Null}(kA) = \operatorname{Null}(A)$. Counterexample: $A = I_2$, $k = 1$. Then $E_1 = \mathbb{R}^2$ but $\operatorname{Null}(I_2) = \{0\}$.

**2. SALAH.** A zero eigenvalue means $A$ is singular, not that a row is zero. Counterexample: $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ has $\det(A) = 0$, hence eigenvalue $0$, but no row is zero.

**3. BENAR.** If $0$ is an eigenvalue then $A$ is singular, so $\operatorname{rank}(A) < n$. Elementary row operations (EBT) preserve the row space and the rank, so a row echelon form of $A$ has fewer than $n$ nonzero rows, hence at least one zero row.

**4. SALAH.** Eigenvectors for one eigenvalue are not unique: any nonzero element of the eigenspace works. For $A = I_2$, $x = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $y = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ are both eigenvectors with eigenvalue $1$, but $x \neq y$.

**5. BENAR.** If $\lambda_1$ and $\lambda_2$ are eigenvalues, then by definition $\det(A - \lambda_1 I) = 0$ and $\det(A - \lambda_2 I) = 0$. Hence both sides are equal. The matrices $A - \lambda_1 I$ and $A - \lambda_2 I$ are different, but their determinants are both zero.
