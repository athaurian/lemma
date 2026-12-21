---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 7
question_label: "Contoh 12"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 16)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide states the answer next to a figure. The task to determine kernel, range, nullity, and rank is taken from the slide title."
  - "The figure is a schematic of V mapping onto itself. It is described in the solution instead of being embedded."
---

## Problem

Contoh 12: kernel, range, nulitas, dan rank

Transformasi identitas $T_2(\mathbf{v}) = \mathbf{v}$.

Tentukan $\operatorname{Kernel}(T_2)$, $\operatorname{Range}(T_2)$, nulitas $T_2$, dan rank $T_2$.

## Hint

The identity fixes every vector. Solve $T_2(\mathbf{v}) = \mathbf{0}$ for the kernel, and note which outputs occur for the range.

## Solution

- Kernel: $T_2(\mathbf{v}) = \mathbf{v}$, so $T_2(\mathbf{v}) = \mathbf{0}$ exactly when $\mathbf{v} = \mathbf{0}$. Thus $\operatorname{Kernel}(T_2) = \{\mathbf{0}\}$.
- Range: every $\mathbf{v}$ is the image of itself, so $\operatorname{Range}(T_2) = V$.
- Nulitas: $\operatorname{nulitas}(T_2) = \dim\{\mathbf{0}\} = 0$.
- Rank: $\operatorname{rank}(T_2) = \dim(V)$.

Again $\operatorname{rank}(T_2) + \operatorname{nulitas}(T_2) = \dim(V) + 0 = \dim(V)$.
