---
id: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Vektor pada Bidang dan Ruang (Materi Ajar 4_1, Januari 2023)"
paper_slug: "alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2"
question_number: 2
question_label: "Pengurangan"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/13_Materi Ajar 4_1 Aljabar Vektor Januari 2023 (2).pdf (p. 24)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide states the task and then demonstrates the constructions of a-b and b-a; no textual answer is printed."
  - "The figure is a TikZ redrawing of the two given arrows from the slide, in black ink per the diagram contract; the construction diagrams of the slide are not reproduced because they show the answer."
---

## Problem

Tentukan $\mathbf{a} - \mathbf{b}$ dan $\mathbf{b} - \mathbf{a}$

![Vektor a mendatar dan vektor b mengarah ke kanan atas](/diagrams/alin-slides-13-materi-ajar-4-1-aljabar-vektor-januari-2023-2-q02-fig1.svg)

## Hint

Subtracting is adding the opposite: $\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$. Draw both vectors from one point and look at the segment between their tips.

## Solution

Vector subtraction is addition of the opposite vector:
$$\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b}).$$

Draw $\mathbf{a}$ and $\mathbf{b}$ from a common initial point $O$, with tips $A$ and $B$ respectively. The vector $-\mathbf{b}$ is the arrow from $B$ back to $O$, so placing it at the tip of $\mathbf{a}$ gives
$$\mathbf{a} - \mathbf{b} = \overrightarrow{BA},$$
the arrow that starts at the tip of $\mathbf{b}$ and ends at the tip of $\mathbf{a}$. Swapping the roles gives
$$\mathbf{b} - \mathbf{a} = \overrightarrow{AB},$$
the same segment traversed in the opposite direction. In particular $\mathbf{b} - \mathbf{a} = -(\mathbf{a} - \mathbf{b})$.

In components, if $\mathbf{a} = (a_1, a_2)$ and $\mathbf{b} = (b_1, b_2)$, then
$$\mathbf{a} - \mathbf{b} = (a_1 - b_1,\ a_2 - b_2), \qquad \mathbf{b} - \mathbf{a} = (b_1 - a_1,\ b_2 - a_2).$$

In the figure $\mathbf{a}$ is horizontal to the right and $\mathbf{b}$ points up and to the right. So $\mathbf{a} - \mathbf{b}$ points down and to the right (from the tip of $\mathbf{b}$ down to the tip of $\mathbf{a}$), while $\mathbf{b} - \mathbf{a}$ points up and to the left, with the same length.
