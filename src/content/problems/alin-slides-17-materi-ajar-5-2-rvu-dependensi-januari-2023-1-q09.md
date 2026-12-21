---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 9
question_label: "Contoh 18"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints the answer."
  - "The slide writes the vectors with set braces (i = {1, 0, 0}); transcribed as tuples."
---

## Problem

Diketahui $S = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$, di mana $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, dan $\mathbf{k} = (0, 0, 1)$ pada $\mathbb{R}^3$. Tentukan apakah $S$ bebas linier.

## Hint

Write the dependence equation $k_1\mathbf{i} + k_2\mathbf{j} + k_3\mathbf{k} = \mathbf{0}$ and read it component by component.

## Solution

The equation

$$ k_1\mathbf{i} + k_2\mathbf{j} + k_3\mathbf{k} = k_1(1,0,0) + k_2(0,1,0) + k_3(0,0,1) = (k_1, k_2, k_3) = (0,0,0) $$

holds exactly when $k_1 = k_2 = k_3 = 0$. The trivial solution is the only one, which the slide prints, so $S = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is linearly independent (bebas linier).
