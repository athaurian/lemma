---
id: "alin-uas-notes-alin-uas-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 2
question_label: "Latihan 2 (2)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Jika semua bobot (pada hasil kali titik Euclid berbobot) adalah $1$, apa yang Anda peroleh?

## Hint

Write the weighted Euclidean dot product with weights $w_1, \dots, w_n$ and set every weight equal to $1$.

## Solution

The weighted Euclidean inner product on $\mathbb{R}^n$ is
$$\langle u, v \rangle = w_1u_1v_1 + w_2u_2v_2 + \cdots + w_nu_nv_n, \qquad w_i > 0.$$
Setting $w_1 = w_2 = \cdots = w_n = 1$ gives
$$\langle u, v \rangle = u_1v_1 + u_2v_2 + \cdots + u_nv_n = u \cdot v,$$
the ordinary Euclidean dot product. The positivity condition $w_i > 0$ remains satisfied, so this is again a valid inner product: the weighted inner product is a genuine generalization of the dot product, recovered when all weights are equal to one.