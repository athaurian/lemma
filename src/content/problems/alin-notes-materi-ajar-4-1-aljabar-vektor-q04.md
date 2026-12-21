---
id: "alin-notes-materi-ajar-4-1-aljabar-vektor-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.1 Aljabar Vektor"
paper_slug: "alin-notes-materi-ajar-4-1-aljabar-vektor"
question_number: 4
question_label: "Pengurangan"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_1 Aljabar Vektor.pdf (p. 27)"
rubric_files: []
has_diagram: true
---

## Problem

Pengurangan

Tentukan $\mathbf{a}-\mathbf{b}$ dan $\mathbf{b}-\mathbf{a}$.

![Vectors a and b sharing a tail](/diagrams/alin-notes-materi-ajar-4-1-aljabar-vektor-q04-fig1.svg)

## Hint

Use $\mathbf{a}-\mathbf{b} = \mathbf{a}+(-\mathbf{b})$: reverse $\mathbf{b}$ and add it at the tip of $\mathbf{a}$.

## Solution

The difference is a sum with the opposite vector: $\mathbf{a}-\mathbf{b} = \mathbf{a}+(-\mathbf{b})$. Draw $-\mathbf{b}$ (same length as $\mathbf{b}$, opposite direction) at the tip of $\mathbf{a}$. The arrow from the tail of $\mathbf{a}$ to the tip of $-\mathbf{b}$ is $\mathbf{a}-\mathbf{b}$. Likewise, draw $-\mathbf{a}$ at the tip of $\mathbf{b}$ to get $\mathbf{b}-\mathbf{a}$.

Because $\mathbf{a}$ and $\mathbf{b}$ share a tail in the figure, the two differences also have a direct reading: $\mathbf{a}-\mathbf{b}$ runs from the tip of $\mathbf{b}$ to the tip of $\mathbf{a}$, and $\mathbf{b}-\mathbf{a}$ runs from the tip of $\mathbf{a}$ to the tip of $\mathbf{b}$. They are the same arrow traversed in opposite directions, so

$$
\mathbf{b}-\mathbf{a} = -(\mathbf{a}-\mathbf{b}).
$$

The two vectors have equal length and opposite direction. In components, if $\mathbf{a} = (a_1, a_2)$ and $\mathbf{b} = (b_1, b_2)$, then

$$
\mathbf{a}-\mathbf{b} = (a_1-b_1,\ a_2-b_2), \qquad \mathbf{b}-\mathbf{a} = (b_1-a_1,\ b_2-a_2).
$$

The source slide applies the same construction to a second pair $\mathbf{u}, \mathbf{v}$, where $\mathbf{u}-\mathbf{v}$ and $\mathbf{v}-\mathbf{u}$ again point in opposite directions.
