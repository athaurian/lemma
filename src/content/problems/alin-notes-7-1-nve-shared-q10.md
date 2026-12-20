---
id: "alin-notes-7-1-nve-shared-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 10
question_label: "11"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

11. Diketahui $\mathbf{v}_1$, $\mathbf{v}_2$ vektor-vektor eigen $A$ yang bersesuaian dgn nilai eigen yg sama: $\lambda$.

- $\mathbf{v}_1 + \mathbf{v}_2$ (dengan $\mathbf{v}_1 + \mathbf{v}_2 \neq \mathbf{0}$) merupakan vektor eigen?
- Jika merupakan vektor eigen, tentukan nilai eigennya.

## Hint

Distribute $A(\mathbf{v}_1 + \mathbf{v}_2)$ and use $A\mathbf{v}_i = \lambda \mathbf{v}_i$.

## Solution

$$A(\mathbf{v}_1 + \mathbf{v}_2) = A\mathbf{v}_1 + A\mathbf{v}_2 = \lambda \mathbf{v}_1 + \lambda \mathbf{v}_2 = \lambda(\mathbf{v}_1 + \mathbf{v}_2).$$

Since $\mathbf{v}_1 + \mathbf{v}_2 \neq \mathbf{0}$, it is an eigenvector, and its eigenvalue is $\lambda$.

More generally, any nonzero linear combination $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ is an eigenvector with eigenvalue $\lambda$, since $A(c_1\mathbf{v}_1 + c_2\mathbf{v}_2) = \lambda(c_1\mathbf{v}_1 + c_2\mathbf{v}_2)$.
