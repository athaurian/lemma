---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 1
question_label: "Hasil kali titik di Rn"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

1. Tuliskan rumus untuk menentukan $\mathbf{a} \cdot \mathbf{b}$
2. Apakah $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$?
3. Benarkah jika soal nomer 2 dibuktikan dengan contoh?
4. Sebutkan sifat-sifat dari hasil kali titik

## Hint

The dot product has two definitions, one in coordinates and one through lengths and the cosine of the angle. For the third question, think about what one example can and cannot establish.

## Solution

1. There are two definitions.
   - In coordinates, for $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$ in $\mathbb{R}^n$, $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + \cdots + a_nb_n$.
   - Geometrically, $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$, where $\theta$ is the angle between $\mathbf{a}$ and $\mathbf{b}$.
2. Yes. Both sides equal $a_1b_1 + \cdots + a_nb_n$, and multiplication of real numbers is commutative, so $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$.
3. No. One example only confirms the claim for one pair of vectors. It cannot prove a statement about every pair, so the general claim needs an algebraic proof. Examples are still useful to build intuition.
4. The four properties are symmetry ($\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$), homogeneity ($(k\mathbf{a}) \cdot \mathbf{b} = k(\mathbf{a} \cdot \mathbf{b})$), additivity ($\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$), and positivity ($\mathbf{a} \cdot \mathbf{a} \ge 0$, with $\mathbf{a} \cdot \mathbf{a} = 0$ only when $\mathbf{a} = \mathbf{0}$).
