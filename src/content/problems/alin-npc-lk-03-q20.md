---
id: "alin-npc-lk-03-q20"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 20
question_label: "B6"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Berikan minimal 5 kalimat yang ekuivalen (memiliki nilai kebenaran yang sama) dengan:

$A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer

## Hint

Every elementary matrix is invertible, and every invertible matrix is a product of elementary matrices. Then list the properties that characterize invertibility.

## Solution

For an $n \times n$ matrix $A$, the following statements are all equivalent to "A can be expressed as a product of elementary matrices":

1. $A$ is invertible.
2. $\det(A) \neq 0$.
3. $A$ is row equivalent to the identity matrix $I_n$.
4. The homogeneous system $Ax = 0$ has only the trivial solution $x = 0$.
5. The system $Ax = b$ is consistent for every $b \in \mathbb{R}^n$.
6. The columns of $A$ are linearly independent.
7. The rows of $A$ are linearly independent.
8. $A$ has $n$ pivots, that is, $\operatorname{rank}(A) = n$.
9. The linear transformation $x \mapsto Ax$ is one-to-one and onto.
10. $0$ is not an eigenvalue of $A$.

The equivalence with the product statement is direct: every elementary matrix is invertible, so a product of elementary matrices is invertible. In the other direction, if $A$ is invertible, Gauss-Jordan reduction $A \to I$ applies row operations, that is, $E_k \cdots E_2E_1A = I$ with each $E_i$ elementary, and then $A = E_1^{-1}E_2^{-1} \cdots E_k^{-1}$, a product of elementary matrices.
