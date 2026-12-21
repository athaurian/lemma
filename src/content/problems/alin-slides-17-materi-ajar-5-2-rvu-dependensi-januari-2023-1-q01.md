---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 1
question_label: "Latihan 3: Kombinasi linier"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints the answers, quoted in the solution."
---

## Problem

Latihan 3: Kombinasi linier

- Apakah $\mathbf{u} = (1, 2)$ merupakan kombinasi linier $\mathbf{v} = (2, 3)$ dan $\mathbf{w} = (1, 1)$?
- Apakah setiap vektor di $\mathbb{R}^3$ merupakan kombinasi linier $\mathbf{i}$, $\mathbf{j}$, dan $\mathbf{k}$?

## Hint

For the first question write $\mathbf{u} = k_1\mathbf{v} + k_2\mathbf{w}$ and solve the resulting $2 \times 2$ system. For the second, try to build an arbitrary vector $(a, b, c)$ out of the standard unit vectors.

## Solution

1. Write $\mathbf{u} = k_1 \mathbf{v} + k_2 \mathbf{w}$, that is, $(1, 2) = k_1(2, 3) + k_2(1, 1)$. Comparing components gives $2k_1 + k_2 = 1$ and $3k_1 + k_2 = 2$, so $k_1 = 1$ and $k_2 = -1$, and $\mathbf{u} = 1\cdot\mathbf{v} + (-1)\cdot\mathbf{w}$ is a linear combination of $\mathbf{v}$ and $\mathbf{w}$.

2. Take any $\mathbf{u} = (a, b, c) \in \mathbb{R}^3$. Since $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, and $\mathbf{k} = (0, 0, 1)$, we have $a\mathbf{i} + b\mathbf{j} + c\mathbf{k} = (a, b, c) = \mathbf{u}$, so every vector of $\mathbb{R}^3$ is a linear combination of $\mathbf{i}$, $\mathbf{j}$, and $\mathbf{k}$.

The slide prints "Jawab: BENAR" for both questions, with the same values $k_1 = 1$ and $k_2 = -1$.
