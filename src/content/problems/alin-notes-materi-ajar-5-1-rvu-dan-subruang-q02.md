---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 2
question_label: "Tunjukkan null(A) subruang"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten B/S note at the bottom of p. 7 is partially illegible and was not extracted."
---

## Problem

Tunjukkan bahwa himpunan semua solusi SPL homogen adalah subruang $R^5$.

$$A_{6 \times 5}\,\bar{x} = \bar{0}$$

## Hint

A subset is a subspace when it is nonempty and closed under addition and scalar multiplication. The homogeneous system is always consistent, and $A$ acts linearly.

## Solution

Let $N = \{\bar{x} \in R^5 : A\bar{x} = \bar{0}\}$.

1. $N$ is nonempty. The homogeneous system is always consistent because $\bar{0}$ is a solution: $A\bar{0} = \bar{0}$.
2. $N$ is closed under addition. For any $\bar{x}, \bar{y} \in N$, with $A\bar{x} = \bar{0}$ and $A\bar{y} = \bar{0}$, linearity of matrix multiplication gives
   $$A(\bar{x} + \bar{y}) = A\bar{x} + A\bar{y} = \bar{0} + \bar{0} = \bar{0},$$
   so $\bar{x} + \bar{y}$ is a solution of $A\bar{x} = \bar{0}$ too.
3. $N$ is closed under scalar multiplication. For any $k \in R$ and $\bar{x} \in N$,
   $$A(k\bar{x}) = k(A\bar{x}) = k\bar{0} = \bar{0},$$
   so $k\bar{x} \in N$.

Since $N$ is nonempty and closed under addition and scalar multiplication, $N$ is a subspace of $R^5$ (Theorem 5.1).
