---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 2
question_label: "Apa sebenarnya hasil kali titik?"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints (2, 8).(1, -2) = 14, but the coordinate computation gives 2 - 16 = -14. The example is kept verbatim and the correct value is used in the verification script."
---

## Problem

Contoh di $R^2$:
- $(2, 8) \cdot (1, -2) = 14$
- $\mathbf{a} = (1, 0)$, $\mathbf{b} = (1, 9)$, maka $\mathbf{a} \cdot \mathbf{b} = 1$

Buatlah beberapa contoh di $R^3$ dan $R^7$.

## Hint

Use the coordinate formula and choose two explicit vectors in each space. A space of higher dimension simply gives you more coordinates to multiply and add.

## Solution

In $\mathbb{R}^3$, take $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (4, -1, 2)$. Then $\mathbf{a} \cdot \mathbf{b} = 1\cdot 4 + 2\cdot(-1) + 3\cdot 2 = 4 - 2 + 6 = 8$. Another: $(1, 0, -1) \cdot (2, 5, 1) = 2 + 0 - 1 = 1$.

In $\mathbb{R}^7$, take $\mathbf{a} = (1, 1, 1, 1, 1, 1, 1)$ and $\mathbf{b} = (1, 2, 3, 4, 5, 6, 7)$. Then $\mathbf{a} \cdot \mathbf{b} = 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28$. Another: $(1, 0, 0, 0, 0, 0, 0) \cdot (9, -2, 4, 1, 0, 3, 5) = 9$.

Every example pairs two vectors and returns one real number. The number of coordinates changes with the space, but the rule is the same.
