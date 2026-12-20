---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 8
question_label: "Latihan Soal 8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "TRUE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 19) prints the answer True."
---

## Problem

$A$ dapat didiagonalkan oleh $P$ menjadi matriks diagonal $D$. Maka $A^2$ dapat didiagonalkan oleh $P$ menjadi $D^2$.

## Hint

Translate the statement into the equation $P^{-1}AP=D$ and square both sides.

## Solution

**True.** "A is diagonalized by $P$ into $D$" means

$$P^{-1}AP=D, \qquad \text{equivalently} \qquad A=PDP^{-1}.$$

Squaring gives

$$A^2=(PDP^{-1})(PDP^{-1})=PD(P^{-1}P)DP^{-1}=PD^2P^{-1},$$

so $P^{-1}A^2P=D^2$. Since $D$ is diagonal, $D^2$ is diagonal too. Therefore $P$ diagonalizes $A^2$ into $D^2$.