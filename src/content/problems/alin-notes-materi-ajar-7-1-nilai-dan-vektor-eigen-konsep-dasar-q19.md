---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 19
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 40)"
rubric_files: []
has_diagram: false
---

## Problem

11. Diketahui $v_1$, $v_2$ vektor-vektor eigen $A$ yang bersesuaian dgn nilai eigen yg sama: $\lambda$.

$v_1 + v_2$ (dengan $v_1 + v_2 \neq 0$) merupakan vektor eigen?

Jika merupakan vektor eigen, tentukan nilai eigennya.

## Hint

Apply $A$ to the sum and use linearity.

## Solution

Since $Av_1 = \lambda v_1$ and $Av_2 = \lambda v_2$,

$$A(v_1 + v_2) = Av_1 + Av_2 = \lambda v_1 + \lambda v_2 = \lambda(v_1 + v_2).$$

By hypothesis $v_1 + v_2 \neq 0$, so $v_1 + v_2$ is an eigenvector of $A$, with the same eigenvalue $\lambda$.

More generally, any nonzero linear combination $c_1v_1 + c_2v_2$ is an eigenvector with eigenvalue $\lambda$.
