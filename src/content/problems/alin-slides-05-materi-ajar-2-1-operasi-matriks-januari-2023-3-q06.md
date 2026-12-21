---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The answer printed on slide 21 only covers the converse direction, from c = 0 or A = O to cA = O."
---

## Problem

Latihan 2

Diketahui bahwa $cA$ adalah matriks nol.

Apa kesimpulan Anda tentang $A$ dan $c$?

## Hint

Suppose $c \neq 0$ and divide one entry equation $c\,a_{ij} = 0$ by $c$. The case $c = 0$ says nothing about $A$.

## Solution

The slide answers:

> Kasus 1
> Jika $c = 0$ untuk sembarang $A$, maka $cA$ adalah matriks nol.
>
> Kasus 2
> Jika $A$ adalah matriks nol untuk $c$ berapa saja, maka $cA$ juga matriks nol.

Those two cases prove the easy direction: if $c = 0$ or $A = O$, then $cA = O$. The question asks for the conclusion in the other direction, starting from $cA = O$.

Suppose $cA = O$ and $c \neq 0$. Every entry satisfies $c\,a_{ij} = 0$, and dividing by $c$ gives $a_{ij} = 0$ for all $i, j$, hence $A = O$.

The full conclusion is therefore: $cA = O$ if and only if $c = 0$ or $A = O$.
