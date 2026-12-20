---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 11
question_label: "Slide 22"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer slide (p. 23) is handwritten: it sketches subspaces A and B of V intersecting at the minimal element 0, with the example of the axes in R^2 meeting at (0,0)."
---

## Problem

Mengapa pernyataan "Terdapat subruang dari ruang vektor $V$ yang saling asing" bernilai salah?

## Hint

What element must every subspace contain? Look at the intersection of two subspaces.

## Solution

Because every subspace contains the zero vector. If $W$ is a subspace of $V$ and $w \in W$, then $0 = 0 \cdot w \in W$, since a subspace is nonempty and closed under scalar multiplication. Hence for any two subspaces $U$ and $W$ of $V$,
$$0 \in U \cap W,$$
so $U \cap W \ne \varnothing$: two subspaces can never be mutually disjoint ("saling asing"). For example, in $R^2$ the $x$-axis and the $y$-axis are subspaces and they intersect at $(0,0)$. The answer slide draws the same argument, showing that the intersection of two subspaces always contains at least the element $0$.
