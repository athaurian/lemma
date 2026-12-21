---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 20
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 41)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Part c is only true under the additional hypothesis lambda != alpha, which the handwritten proof uses but the printed statement omits."
---

## Problem

Latihan

BENAR/SALAH

a. Jika $v$ adalah vektor eigen dari $A$ maka $kv$ adalah vektor eigen dari $A$.
b. Jika $u$ dan $v$ vektor eigen dari $A$ untuk nilai eigen yang sama, yaitu $\lambda$, maka kombinasi linear (tak nol) dari $u$ dan $v$ juga merupakan vektor eigen dari $A$ yang bersesuaian dengan $\lambda$.
c. $u$ vektor eigen dari $A$ yang bersesuaian dengan $\lambda$, dan $w$ vektor eigen yang bersesuaian dengan $\alpha$. Maka $u$ dan $w$ bebas linear.

## Hint

Check each statement against the definition, including the cases $k = 0$ and $\lambda = \alpha$.

## Solution

**a. SALAH** as written. If $k = 0$, then $kv = 0$ and the zero vector is not an eigenvector. For $k \neq 0$ the statement is true: $A(kv) = kAv = \lambda(kv)$ and $kv \neq 0$. This is why the handwritten answer adds the condition $(k \neq 0)$.

**b. BENAR.** Let $w = c_1u + c_2v \neq 0$. Then

$$Aw = c_1Au + c_2Av = c_1\lambda u + c_2\lambda v = \lambda(c_1u + c_2v) = \lambda w,$$

so $w$ is an eigenvector with eigenvalue $\lambda$.

**c. BENAR only if $\lambda \neq \alpha$.** If $\lambda \neq \alpha$ and $u$, $w$ were dependent, then $u = kw$ with $k \neq 0$ (both vectors are nonzero). Then

$$\lambda u = Au = kAw = k\alpha w = \alpha u,$$

so $(\lambda - \alpha)u = 0$. Since $u \neq 0$, this forces $\lambda = \alpha$, a contradiction. Hence $u$ and $w$ are linearly independent.

Without the hypothesis $\lambda \neq \alpha$ the statement is false: for $A = I$, $u = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $w = \begin{bmatrix} 2 \\ 0 \end{bmatrix}$ are both eigenvectors with eigenvalue $1$ and they are dependent.

The handwritten answer says "Benar, tidak mungkin bergantung linear" and its proof assumes $\lambda \neq \alpha$.
