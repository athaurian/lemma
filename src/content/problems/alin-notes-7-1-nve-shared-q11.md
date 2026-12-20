---
id: "alin-notes-7-1-nve-shared-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 11
question_label: "Latihan BENAR/SALAH"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 27)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

BENAR/SALAH

a. Jika $v$ adalah vektor eigen dari $A$ maka $kv$ adalah vektor eigen dari $A$.
b. Jika $u$ dan $v$ vektor eigen dari $A$ untuk nilai eigen yang sama, yaitu $\lambda$, maka kombinasi linear (tak nol) dari $u$ dan $v$ juga merupakan vektor eigen dari $A$ yang bersesuaian dengan $\lambda$.
c. $u$ vektor eigen dari $A$ yang bersesuaian dengan $\lambda$, dan $w$ vektor eigen yang bersesuaian dengan $\alpha$. Maka $u$ dan $w$ bebas linear.

## Hint

Check each statement against the definition, including the zero-vector edge cases.

## Solution

**a. SALAH** as written. If $k = 0$, then $kv = 0$, and the zero vector is not an eigenvector. For $k \neq 0$ the statement is true: $A(kv) = kAv = \lambda(kv)$ and $kv \neq 0$ (see problem 10).

**b. BENAR.** Let $w = c_1u + c_2v \neq 0$. Then

$$Aw = c_1Au + c_2Av = c_1\lambda u + c_2\lambda v = \lambda(c_1u + c_2v) = \lambda w,$$

so $w$ is an eigenvector with eigenvalue $\lambda$.

**c. SALAH** in general. It is true when $\lambda \neq \alpha$: eigenvectors belonging to distinct eigenvalues are linearly independent. But if $\lambda = \alpha$ they can be dependent. For example $A = I$, $u = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $w = \begin{bmatrix} 2 \\ 0 \end{bmatrix}$ are both eigenvectors with eigenvalue $1$, and they are linearly dependent. The statement needs the hypothesis $\lambda \neq \alpha$.
