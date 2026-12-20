---
id: "alin-notes-7-1-nve-shared-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 9
question_label: "10"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Page 23 labels the computation Aa = 2v, but a = 2v, so the correct identity is Aa = 2a (= 4v). The numeric computation [2 0; 4 1][2; 8] = [4; 16] = 2[2; 8] is correct."
---

## Problem

10. Tunjukkan bahwa: jika $v$ vektor eigen yang bersesuaian dengan $\lambda$ maka $kv$ ($k$ tidak nol) juga vektor eigen yang bersesuaian dengan $\lambda$

## Hint

Compute $A(kv)$ using linearity, and check that $kv$ is still nonzero.

## Solution

Let $v \neq 0$ and $Av = \lambda v$, and let $k \neq 0$. Then $kv \neq 0$, and

$$A(kv) = kAv = k(\lambda v) = \lambda (kv).$$

So $kv$ is an eigenvector with the same eigenvalue $\lambda$.

The condition $k \neq 0$ is necessary: for $k = 0$, $kv = 0$ is not an eigenvector, since eigenvectors must be nonzero.

An illustration from the notes: for $A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}$, $v = \begin{bmatrix} 1 \\ 4 \end{bmatrix}$ has $Av = 2v$, and $w = \begin{bmatrix} 0 \\ 4 \end{bmatrix}$ has $Aw = w$. Then $a = 2v = \begin{bmatrix} 2 \\ 8 \end{bmatrix}$ satisfies $Aa = \begin{bmatrix} 4 \\ 16 \end{bmatrix} = 2a$, and $b = 3w = \begin{bmatrix} 0 \\ 12 \end{bmatrix}$ satisfies $Ab = b$.
