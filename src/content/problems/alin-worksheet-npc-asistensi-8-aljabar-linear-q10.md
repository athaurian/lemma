---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 10
question_label: "Latihan Soal 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The label Latihan Soal 10 is printed twice in the deck (pages 30 and 32). This entry is the first one, and question_number follows document order."
  - "The printed statement says if only if, presumably a typo for if and only if. It is kept verbatim and both directions are proved."
---

## Problem

If the characteristic equation of A is $(\lambda - 3)^2 (\lambda - 2) (\lambda + 1) = 0$, then A is diagonalizable if only if the geometric multiplicity of 3 is 2.

## Hint

A matrix is diagonalizable exactly when it has enough linearly independent eigenvectors, that is, when the geometric multiplicities add up to the size of the matrix. Use $1 \le \mathrm{GM} \le \mathrm{AM}$ for each eigenvalue.

## Solution

**True.** The characteristic polynomial has degree 4, so $A$ is $4 \times 4$. The eigenvalue $3$ has AM 2, while $2$ and $-1$ each have AM 1.

$A$ is diagonalizable exactly when it has 4 linearly independent eigenvectors, that is, when

$$\mathrm{GM}(3) + \mathrm{GM}(2) + \mathrm{GM}(-1) = 4.$$

For every eigenvalue $1 \le \mathrm{GM} \le \mathrm{AM}$, so $\mathrm{GM}(2) = 1$ and $\mathrm{GM}(-1) = 1$, while $\mathrm{GM}(3)$ is either 1 or 2. The sum equals 4 exactly when $\mathrm{GM}(3) = 2$.

The printed "if only if" is read as "if and only if": the argument above proves both directions.