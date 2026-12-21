---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 1
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The determinant display on the slide prints the first determinant with rows (4, 4) and (3, 2), but the row is (4, -4), so the determinant is 20. The printed final answer (20, -2, 3) is correct."
---

## Problem

Contoh 3: hitung $\mathbf{v} \times \mathbf{w}$ dengan $\mathbf{v} = (1, 4, -4)$ dan $\mathbf{w} = (0, 3, 2)$.

## Hint

Use $\mathbf{v} \times \mathbf{w} = (v_2w_3 - v_3w_2)\mathbf{i} - (v_1w_3 - v_3w_1)\mathbf{j} + (v_1w_2 - v_2w_1)\mathbf{k}$, the three $2 \times 2$ determinants built from the rows $(v_1, v_2, v_3)$ and $(w_1, w_2, w_3)$.

## Solution

Write the rows of the determinant as $(v_1, v_2, v_3) = (1, 4, -4)$ and $(w_1, w_2, w_3) = (0, 3, 2)$.

$$\begin{aligned} \mathbf{v} \times \mathbf{w} &= (v_2w_3 - v_3w_2)\mathbf{i} - (v_1w_3 - v_3w_1)\mathbf{j} + (v_1w_2 - v_2w_1)\mathbf{k} \\ &= (4 \cdot 2 - (-4) \cdot 3)\mathbf{i} - (1 \cdot 2 - (-4) \cdot 0)\mathbf{j} + (1 \cdot 3 - 4 \cdot 0)\mathbf{k} \\ &= (8 + 12)\mathbf{i} - 2\mathbf{j} + 3\mathbf{k} \\ &= 20\mathbf{i} - 2\mathbf{j} + 3\mathbf{k} \end{aligned}$$

So $\mathbf{v} \times \mathbf{w} = (20, -2, 3)$.
