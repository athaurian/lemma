---
id: "alin-uas-pilgan-uas-alin-20-21-1-q58"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 58
question_label: "58"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $S$ himpunan orthogonal di ruang hasil kali dalam $V$, dan $S$ tidak memuat vektor nol, maka $S$ bebas linear.

## Hint

Take a finite linear combination equal to zero and take its inner product with each element of $S$.

## Solution

Let $\mathbf{s}_1, \dots, \mathbf{s}_k \in S$ and suppose

$$c_1\mathbf{s}_1 + \cdots + c_k\mathbf{s}_k = \mathbf{0}.$$

Taking the inner product with $\mathbf{s}_j$ and using $\langle \mathbf{s}_i, \mathbf{s}_j \rangle = 0$ for $i \neq j$,

$$c_j \langle \mathbf{s}_j, \mathbf{s}_j \rangle = 0.$$

Since $\mathbf{s}_j \neq \mathbf{0}$, $\langle \mathbf{s}_j, \mathbf{s}_j \rangle \neq 0$, hence $c_j = 0$ for every $j$. The set is linearly independent. The statement is **True**.
