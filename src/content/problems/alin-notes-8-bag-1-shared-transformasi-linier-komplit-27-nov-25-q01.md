---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 12)"
rubric_files: []
has_diagram: false
---
## Problem

Didefinisikan fungsi dari $\mathbb{R}^2$ ke $\mathbb{R}^2$

$$T: (v_1, v_2) \mapsto (v_1 + 2v_2, v_2).$$

Buktikan bahwa $T$ merupakan transformasi linier.

## Hint

A linear transformation preserves addition and scalar multiplication. Check both properties directly from the formula.

## Solution

Take $v = (v_1, v_2)$ and $w = (w_1, w_2)$ in $\mathbb{R}^2$ and a scalar $k$.

**Additivity.**

$$T(v + w) = T(v_1 + w_1, v_2 + w_2) = \big((v_1 + w_1) + 2(v_2 + w_2),\, v_2 + w_2\big).$$

Split the right-hand side into the two transformation values:

$$\big((v_1 + w_1) + 2(v_2 + w_2),\, v_2 + w_2\big) = (v_1 + 2v_2,\, v_2) + (w_1 + 2w_2,\, w_2) = T(v) + T(w).$$

**Homogeneity.**

$$T(kv) = T(kv_1, kv_2) = (kv_1 + 2kv_2,\, kv_2) = k(v_1 + 2v_2,\, v_2) = k\,T(v).$$

Both defining properties are satisfied, so $T$ is a linear transformation.
