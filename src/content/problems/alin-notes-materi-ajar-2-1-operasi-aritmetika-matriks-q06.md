---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 6
question_label: "Latihan 2: cA = O"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer printed on slide 22 only covers the converse direction, from c = 0 or A = O to cA = O."
---

## Problem

Latihan 2

Diketahui bahwa $cA$ adalah matriks nol. Apa kesimpulan Anda tentang $A$ dan $c$?

## Hint

Suppose $c \neq 0$ and divide one entry equation $c\,a_{ij} = 0$ by $c$. Remember that the case $c = 0$ says nothing about $A$.

## Solution

The slide answers:

> Kasus 1. Jika $c = 0$ untuk sembarang $A$, maka $cA$ adalah matriks nol.
> Kasus 2. Jika $A$ adalah matriks nol untuk $c$ berapa saja, maka $cA$ juga matriks nol.

Those two cases prove the easy direction: if $c = 0$ or $A = O$, then $cA = O$. The question asks for the conclusion in the other direction, starting from $cA = O$.

Suppose $cA = O$ and $c \neq 0$. For every entry, $c\,a_{ij} = 0$. Since $c \neq 0$, it follows that $a_{ij} = 0$ for all $i, j$, hence $A = O$.

The full conclusion is therefore: $cA = O$ if and only if $c = 0$ or $A = O$.
