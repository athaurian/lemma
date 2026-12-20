---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 14-15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 15 answers '3x3=9 kofaktor'. The problem text has no question mark in the source."
---

## Problem

A matriks berordo 3x3, maka terdapat berapa kofaktor

## Hint

A cofactor is attached to one entry, so count the entries of a $3 \times 3$ matrix.

## Solution

For each entry $a_{ij}$ of a $3 \times 3$ matrix there is one cofactor

$$C_{ij} = (-1)^{i+j} M_{ij},$$

where $M_{ij}$ is the minor obtained by deleting row $i$ and column $j$. The index pairs $(i, j)$ with $i, j \in \{1, 2, 3\}$ number $3 \times 3 = 9$, so a $3 \times 3$ matrix has **9** cofactors.