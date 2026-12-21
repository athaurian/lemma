---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 11
question_label: "Contoh 18"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 18) from the RVU Basis dan Dimensi deck, answered on the slide. No rubric or answer key exists."
  - "The slide writes S {i, j, k} and i = {1, 0, 0} with set braces where tuples are meant. Kept verbatim."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 18:

Diketahui $S\{i, j, k\}$, di mana $i = \{1, 0, 0\}$, $j = \{0, 1, 0\}$, dan $k = \{0, 0, 1\}$ pada $R^3$. Tentukan apakah $S$ bebas linier.

## Hint

Set up $k_1\mathbf{i} + k_2\mathbf{j} + k_3\mathbf{k} = \mathbf{0}$ and see what the three coordinates force for $k_1, k_2, k_3$.

## Solution

Take scalars $k_1, k_2, k_3$ with
$$k_1\mathbf{i} + k_2\mathbf{j} + k_3\mathbf{k} = \mathbf{0}.$$
In coordinates,
$$k_1(1, 0, 0) + k_2(0, 1, 0) + k_3(0, 0, 1) = (k_1, k_2, k_3) = (0, 0, 0),$$
so $k_1 = 0$, $k_2 = 0$ and $k_3 = 0$. The equation is satisfied only by the trivial solution, hence $S = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ is linearly independent (bebas linier). Equivalently, the matrix with these vectors as columns is the identity, whose determinant is $1 \ne 0$.
