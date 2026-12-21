---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 16
question_label: "Latihan 1.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 45)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1.2

1. Pada hasil kali dalam yang dibangkitkan oleh matriks $A$, jika $A$ adalah matriks identitas, apa yang kalian peroleh?
2. Jika semua bobot (pada hasil kali titik berbobot) adalah 1, apa yang kamu peroleh?

## Hint

Substitute the special matrix or the special weights into the definition and compare the result with the dot product.

## Solution

1. With $A = I$, $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v} = \mathbf{u} \cdot \mathbf{v}$, so we recover the Euclidean dot product.
2. With $w_1 = \cdots = w_n = 1$, $\langle \mathbf{u}, \mathbf{v} \rangle = \sum 1 \cdot u_iv_i = \mathbf{u} \cdot \mathbf{v}$, again the Euclidean dot product.

In both cases the general construction reduces to the ordinary dot product, which is the simplest inner product on $R^n$.
