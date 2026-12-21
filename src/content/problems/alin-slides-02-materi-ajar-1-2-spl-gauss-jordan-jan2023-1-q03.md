---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 3
question_label: "Pertanyaan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Pertanyaan:

1. Mengapa skalar (konstanta) pengali persamaan tidak boleh nol?
2. Jika persamaan ke-2 dijumlahkan dengan $k$ kali persamaan ke-3, apakah persamaan ke-3 dihilangkan dari spl?
3. Jika spl disajikan dalam matriks augmented, bagaimana operasi di atas dilakukan?

## Hint

An operation on a system is allowed only when it can be undone and leaves the solution set unchanged. Think about what multiplying an equation by zero does to the information it carries.

## Solution

1. Multiplying an equation by $0$ collapses it to $0 = 0$, which is satisfied by every value of the unknowns. The new system then has more solutions than the original, so it is not equivalent. More generally, the operation $R_i \leftarrow kR_i$ is reversible only when $k \neq 0$, with inverse $R_i \leftarrow \frac{1}{k}R_i$.

2. No. The operation replaces equation 2 by equation $2 + k \cdot 3$, while equation 3 stays in the system. Dropping equation 3 would remove a constraint and could enlarge the solution set. Keeping both equations 2 and 3 is what makes the operation reversible, since equation 2 can be recovered as $(2 + k \cdot 3) - k \cdot 3$.

3. On the augmented matrix there are three elementary row operations. Multiply a row by a nonzero scalar, $R_i \leftarrow kR_i$. Swap two rows, $R_i \leftrightarrow R_j$. Add a multiple of one row to another, $R_i \leftarrow R_i + kR_j$. Each acts on whole rows, that is, on all coefficients of one equation together with its constant.
