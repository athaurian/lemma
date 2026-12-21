---
id: "alin-notes-materi-ajar-5-2a-deplin-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 6
question_label: "Algoritma: S bebas linear"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 21)"
rubric_files: []
has_diagram: false
---

## Problem

Algoritma: $S$ bebas linear

Tuliskan algoritma untuk menentukan apakah himpunan $S$ bebas atau bergantung linear

## Hint

Turn the definition $k_1v_1 + \cdots + k_rv_r = 0$ into a homogeneous linear system and count its free variables.

## Solution

Let $S = \{v_1, v_2, \dots, v_r\}$ be a set of vectors, each with $m$ entries.

1. Form the matrix $A = [v_1\ v_2\ \cdots\ v_r]$, whose columns are the vectors of $S$.
2. Write the homogeneous system $A k = 0$, where $k = (k_1, \dots, k_r)^T$.
3. Solve the system by row-reducing the augmented matrix $[A \mid 0]$ to echelon (or reduced echelon) form.
4. If every column of $A$ is a pivot column (no free variables), the only solution is $k = 0$, and $S$ is linearly independent.
5. If at least one column is not a pivot column (there is a free variable), the system has a nontrivial solution, and $S$ is linearly dependent.

Equivalently, $S$ is independent exactly when $\operatorname{rank}(A) = r$, the number of vectors in $S$. When $r = m$ this is the same as $\det A \neq 0$.

The annotated slide summarizes the same procedure: build the matrix, write the homogeneous system, solve it, and inspect whether the solution is trivial only or has many solutions.
