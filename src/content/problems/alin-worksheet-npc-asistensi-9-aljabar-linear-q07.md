---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 7
question_label: "Latihan Soal 7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "FALSE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 16)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 17) prints the answer False."
---

## Problem

$A$ berordo $n \times n$ dan mempunyai $(n-3)$ nilai eigen berbeda, maka $A$ tidak dapat didiagonalkan.

## Hint

Fewer distinct eigenvalues does not prevent diagonalizability. A diagonal matrix with repeated diagonal entries is already a counterexample.

## Solution

**False.** Take $n=4$ and $A=I_4$. The identity has exactly one distinct eigenvalue, and $n-3=1$, yet $A$ is diagonal and therefore diagonalizable.

The argument extends to every $n\ge 4$: a diagonal matrix whose diagonal entries take exactly $n-3$ distinct values has exactly $n-3$ distinct eigenvalues and is diagonalizable because it is diagonal. Having few distinct eigenvalues says nothing against diagonalizability, only that the eigenspaces of the repeated eigenvalues must be large enough.