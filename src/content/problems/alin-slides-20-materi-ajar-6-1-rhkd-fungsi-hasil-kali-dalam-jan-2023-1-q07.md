---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 7
question_label: "Buktikan: sifat homogen"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide proof exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "The slide prints the statement as $(k\\mathbf{a})\\cdot\\mathbf{b} = k(\\mathbf{b}\\cdot\\mathbf{a})$, which is transcribed verbatim. The usual form is $k(\\mathbf{a}\\cdot\\mathbf{b})$, equal to it by symmetry."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sifat hasil kali titik di $\mathbb{R}^{n}$ (2)

Buktikan $(k\mathbf{a})\cdot\mathbf{b} = k(\mathbf{b}\cdot\mathbf{a})$ untuk setiap $\mathbf{a}$ dan $\mathbf{b}$ elemen $\mathbb{R}^{n}$ dan $k$ bilangan real

## Hint

Pull the scalar out of the sum, then use the symmetry of the dot product to change the order inside the parentheses.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$. Then $k\mathbf{a} = (ka_1, \dots, ka_n)$, so
$$(k\mathbf{a})\cdot\mathbf{b} = (ka_1)b_1 + \dots + (ka_n)b_n = k(a_1b_1 + \dots + a_nb_n) = k(\mathbf{a}\cdot\mathbf{b}).$$
By symmetry, established in the previous problem, $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$, hence
$$(k\mathbf{a})\cdot\mathbf{b} = k(\mathbf{b}\cdot\mathbf{a}).$$
This is the homogeneity property.
