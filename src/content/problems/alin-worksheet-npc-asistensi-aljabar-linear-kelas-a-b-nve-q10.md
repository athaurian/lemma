---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q10.py"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer slides on pp. 25 and 26 are duplicates of the same solution."
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 24)"
---

## Problem

$A = PDP^{-1}$ dan $\det(A) = 2$, maka $\det(D^3) = \dots$

## Hint

Similar matrices have the same determinant, and the determinant is multiplicative.

## Solution

Since $P$ is invertible, $\det(P^{-1}) = 1/\det(P)$, so

$$\det(A) = \det(PDP^{-1}) = \det(P)\det(D)\det(P^{-1}) = \det(D)\frac{\det(P)}{\det(P)} = \det(D).$$

Then, by multiplicativity of the determinant,

$$\det(D^3) = \det(D)^3 = \det(A)^3 = 2^3 = 8.$$
