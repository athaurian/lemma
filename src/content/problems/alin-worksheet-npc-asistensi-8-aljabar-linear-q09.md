---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 9
question_label: "Latihan Soal 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 28)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The statement is kept verbatim, including the missing of after eigenvalue."
---

## Problem

True or False, If 0 is not an eigenvalue A and A is of size n by n, then rank(A) is n.

## Hint

Connect three facts: 0 is an eigenvalue exactly when $A$ is singular, a square matrix is invertible exactly when its RREF is the identity, and the rank counts the leading ones.

## Solution

**True.** By definition, $0$ is an eigenvalue of $A$ exactly when a nonzero $x$ satisfies

$$Ax = 0 \cdot x = 0,$$

that is, exactly when the homogeneous system $Ax = 0$ has a nontrivial solution. This happens if and only if $A$ is singular, which for a square matrix means $\det(A) = 0$.

So if 0 is not an eigenvalue then $\det(A) \neq 0$ and $A$ is invertible. The RREF of an invertible $n \times n$ matrix is $I_n$, which has exactly $n$ leading ones, which means

$$\operatorname{rank}(A) = n.$$