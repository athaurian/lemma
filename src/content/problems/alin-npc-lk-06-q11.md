---
id: "alin-npc-lk-06-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 11
question_label: "C5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{x}$ merupakan solusi dari $A\mathbf{x} = \mathbf{0}$'
  - key: "b"
    text: '$\mathbf{x}$ adalah solusi tidak trivial dari $A\mathbf{x} = k I \mathbf{x}$'
  - key: "c"
    text: '$\mathbf{x} \in Null(kI - A) - \{\mathbf{0}\}$'
  - key: "d"
    text: '$2\mathbf{x}$ juga merupakan vektor eigen dari $A$'
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $A$ adalah matriks berukuran $n \times n$, $k$ adalah nilai eigen dari $A$, dan $\mathbf{x}$ adalah vektor eigen yang bersesuaian dengan $k$. Pernyataan berikut benar, KECUALI...

a. $\mathbf{x}$ merupakan solusi dari $A\mathbf{x} = \mathbf{0}$

b. $\mathbf{x}$ adalah solusi tidak trivial dari $A\mathbf{x} = k I \mathbf{x}$

c. $\mathbf{x} \in Null(kI - A) - \{\mathbf{0}\}$

d. $2\mathbf{x}$ juga merupakan vektor eigen dari $A$

## Hint

Use $A\mathbf{x} = k\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, and test each option against it.

## Solution

By definition $A\mathbf{x} = k\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$.

- **a is the exception.** $A\mathbf{x} = \mathbf{0}$ would require $k\mathbf{x} = \mathbf{0}$, which for $\mathbf{x} \neq \mathbf{0}$ forces $k = 0$. An eigenvalue can be nonzero, so in general $\mathbf{x}$ is not a solution of $A\mathbf{x} = \mathbf{0}$.
- **b is true:** $A\mathbf{x} = k\mathbf{x} = kI\mathbf{x}$, and $\mathbf{x} \neq \mathbf{0}$ makes the solution nontrivial.
- **c is true:** $(kI - A)\mathbf{x} = k\mathbf{x} - A\mathbf{x} = \mathbf{0}$ and $\mathbf{x} \neq \mathbf{0}$, so $\mathbf{x} \in \operatorname{Null}(kI - A) - \{\mathbf{0}\}$.
- **d is true:** $A(2\mathbf{x}) = 2A\mathbf{x} = 2k\mathbf{x} = k(2\mathbf{x})$ and $2\mathbf{x} \neq \mathbf{0}$.

Therefore the correct choice is **a**.
