---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 7
question_label: "07"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 14-15)"
rubric_files: []
has_diagram: false
---

## Problem

$A$, $B$, dan $C$ adalah matriks persegi, jika $AC = BC$, maka $A = B$.

## Hint

Cancellation needs an inverse. What happens when $C$ is the zero matrix?

## Solution

**Salah** (false). From $AC = BC$ we get

$$(A-B)C = O.$$

This does not force $A-B = O$: a product of nonzero matrices can be the zero matrix when $C$ is singular (has no inverse).

Counterexample:

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}, \qquad C = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}.$$

Then $AC = BC = O$, but $A \neq B$.

If $C$ is invertible, the implication is true: multiply both sides on the right by $C^{-1}$ to obtain $A = B$.
