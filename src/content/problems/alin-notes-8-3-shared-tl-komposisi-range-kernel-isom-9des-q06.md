---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (pp. 24-25)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 11: kernel, range, nullitas, dan rank

1. Transformasi nol $T_1: V \to W$, dengan $T(v) = 0$ untuk setiap $v$ di $V$

Tentukan kernel, range, nullitas, dan rank $T_1$.

## Hint

Every vector is mapped to the zero vector. Ask which vectors map to $0$ and which vectors are images.

## Solution

Since $T_1(v) = 0$ for every $v \in V$:

- $\operatorname{Ker}(T_1) = \{v \in V : T_1(v) = 0\} = V$, so $\operatorname{nullity}(T_1) = \dim(V)$.
- $\operatorname{Range}(T_1) = \{T_1(v) : v \in V\} = \{0\}$, so $\operatorname{rank}(T_1) = \dim\{0\} = 0$.

These are the printed answers: $Kernel(T_1) = V$, $nulitas(T_1) = \dim(V)$, $Range(T_1) = \{0\}$, $rank(T_1) = 0$. The rank-nullity theorem is satisfied, since $0 + \dim(V) = \dim(V)$.
