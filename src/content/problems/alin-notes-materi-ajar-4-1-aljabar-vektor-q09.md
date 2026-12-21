---
id: "alin-notes-materi-ajar-4-1-aljabar-vektor-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.1 Aljabar Vektor"
paper_slug: "alin-notes-materi-ajar-4-1-aljabar-vektor"
question_number: 9
question_label: "Perkalian vektor dengan skalar"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-1-aljabar-vektor-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_1 Aljabar Vektor.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

Perkalian vektor dengan skalar

- $k$ bilangan real, $\mathbf{a}$ vektor
- Gambar vektor $\mathbf{a} = (3, 2)$
- Tentukan $2\mathbf{a}$, $\frac{1}{2}\mathbf{a}$, $-2\mathbf{a}$ (secara aljabar dan geometris)

## Hint

Multiply each component by the scalar. Geometrically, a positive scalar keeps the direction and stretches or shrinks the arrow, while a negative scalar also reverses the direction.

## Solution

Aljabar: multiply each component by the scalar,

$$
2\mathbf{a} = 2(3, 2) = (6, 4), \qquad \frac{1}{2}\mathbf{a} = \left(\frac{3}{2}, 1\right), \qquad -2\mathbf{a} = -2(3, 2) = (-6, -4).
$$

Geometris: $\mathbf{a}$ is an arrow 3 units right and 2 units up. Its multiples stay on the same line through the origin:

- $2\mathbf{a} = (6, 4)$ points the same way and is twice as long.
- $\frac{1}{2}\mathbf{a} = \left(\frac{3}{2}, 1\right)$ points the same way and is half as long.
- $-2\mathbf{a} = (-6, -4)$ points the opposite way and is twice as long.

All of them are parallel to $\mathbf{a}$, since each equals $k\mathbf{a}$ with $k \in \{2, \tfrac{1}{2}, -2\}$.
