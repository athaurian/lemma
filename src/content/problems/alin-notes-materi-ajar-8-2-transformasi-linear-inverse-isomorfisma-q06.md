---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 6
question_label: "Contoh 11"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide states the answer next to a figure. The task to determine kernel, range, nullity, and rank is taken from the slide title."
  - "The figure is a schematic of V mapping into W. It is described in the solution instead of being embedded."
---

## Problem

Contoh 11: kernel, range, nulitas, dan rank

Transformasi nol $T_1: V \to W$, dengan $T_1(\mathbf{v}) = \mathbf{0}$ untuk setiap $\mathbf{v}$ di $V$.

Tentukan $\operatorname{Kernel}(T_1)$, $\operatorname{Range}(T_1)$, nulitas $T_1$, dan rank $T_1$.

## Hint

Every vector is sent to the zero vector. Read the definitions: the kernel collects the inputs mapped to $\mathbf{0}$, and the range collects the outputs that actually occur.

## Solution

- Kernel: $T_1(\mathbf{v}) = \mathbf{0}$ for every $\mathbf{v} \in V$, so every vector of $V$ lies in the kernel. Since the kernel is contained in $V$, $\operatorname{Kernel}(T_1) = V$.
- Range: the only output is $\mathbf{0}$, so $\operatorname{Range}(T_1) = \{\mathbf{0}\}$.
- Nulitas: $\operatorname{nulitas}(T_1) = \dim\left(\operatorname{Kernel}(T_1)\right) = \dim(V)$.
- Rank: $\operatorname{rank}(T_1) = \dim\left(\operatorname{Range}(T_1)\right) = \dim\{\mathbf{0}\} = 0$.

These values agree with the rank-nullity theorem, $\operatorname{rank}(T_1) + \operatorname{nulitas}(T_1) = 0 + \dim(V) = \dim(V)$.
