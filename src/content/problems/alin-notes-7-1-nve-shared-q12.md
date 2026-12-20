---
id: "alin-notes-7-1-nve-shared-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 12
question_label: "12"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 28)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 29)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 30)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Pages 29-31 are the worked examples that follow this exercise; they are reproduced in the solution."
---

## Problem

12. Berikan contoh: $u$, $v$ dan $w$ vektor eigen dari $A$ yang bersesuaian dengan $\lambda$

$u$ dan $w$ bergantung linear

$v$ dan $w$ bebas linear.

Versi 2: Mengapa 2 vektor yang bersesuaian dengan dua nilai eigen berbeda selalu bebas linear?

## Hint

For the example, try a matrix whose eigenspace has dimension at least 2, such as the identity. For Versi 2, suppose $c_1v_1 + c_2v_2 = 0$ and apply $A$.

## Solution

**Example.** Take $A = I_2$, for which every nonzero vector is an eigenvector with $\lambda = 1$. Let

$$w = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad u = \begin{bmatrix} 2 \\ 0 \end{bmatrix} = 2w, \qquad v = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

Then $u$ and $w$ are linearly dependent, while $v$ and $w$ are linearly independent, even though all three have the same eigenvalue.

Two more examples from the notes:

- $A = \begin{bmatrix} 3 & 0 \\ 0 & 7 \end{bmatrix}$ has eigenvalues $3$ and $7$. The vectors $w = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ (for $3$) and $v = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ (for $7$) are linearly independent.
- $B = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ has $(1 - \lambda)^3 = 0$, so $\lambda = 1$ only. The vectors $u = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ and $v = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$ are independent eigenvectors, while $w = \begin{bmatrix} 10 \\ 0 \\ 0 \end{bmatrix} = 10u$ is dependent with $u$.

**Versi 2.** Let $v_1$, $v_2$ be eigenvectors for distinct eigenvalues $\lambda_1 \neq \lambda_2$, and suppose

$$c_1v_1 + c_2v_2 = 0.$$

Applying $A$ gives $c_1\lambda_1v_1 + c_2\lambda_2v_2 = 0$. Multiply the first equation by $\lambda_2$ and subtract:

$$c_1(\lambda_1 - \lambda_2)v_1 = 0.$$

Since $v_1 \neq 0$ and $\lambda_1 \neq \lambda_2$, $c_1 = 0$. Then $c_2v_2 = 0$ with $v_2 \neq 0$ gives $c_2 = 0$. Hence $v_1$ and $v_2$ are linearly independent.

The same argument extends by induction: eigenvectors belonging to distinct eigenvalues are always linearly independent. By contrast, eigenvectors of one repeated eigenvalue can be dependent (as $u$ and $w$ above) or independent (as $u$ and $v$ above).
