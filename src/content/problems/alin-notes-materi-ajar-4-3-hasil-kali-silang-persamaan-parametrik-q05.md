---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 5
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 6: Carilah persamaan parametrik dari garis yang melewati titik $(1, 2, -3)$ dan sejajar dengan vektor $\mathbf{v} = (4, 5, -7)$.

## Hint

A line through the point $P_0$ with direction $\mathbf{v}$ is $(x, y, z) = P_0 + t\mathbf{v}$. Read the three coordinates off separately.

## Solution

With $P_0 = (1, 2, -3)$ and $\mathbf{v} = (4, 5, -7)$:

$$(x, y, z) = (1, 2, -3) + t(4, 5, -7).$$

Equivalently,

$$x = 1 + 4t, \quad y = 2 + 5t, \quad z = -3 - 7t, \quad -\infty < t < \infty.$$

At $t = 0$ the line passes through $(1, 2, -3)$, and its direction vector is $(4, 5, -7)$, so it is parallel to $\mathbf{v}$.
