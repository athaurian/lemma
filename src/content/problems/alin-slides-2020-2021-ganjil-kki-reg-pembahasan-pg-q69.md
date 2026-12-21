---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q69"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 9
question_label: "9"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected and highlighted."
---

## Problem

Vektor $2x + x^{2}$ dan $1 + x - x^{2}$ ortogonal di ruang hasil kali dalam $P^{2}$ dengan hasil kali dalam $\langle \mathbf{p}, \mathbf{q} \rangle = p_{0}q_{0} + p_{1}q_{1} + 3p_{2}q_{2}$ dengan $\mathbf{p} = p_{0} + p_{1}x + p_{2}x^{2}$ dan $\mathbf{q} = q_{0} + q_{1}x + q_{2}x^{2}$.

## Hint

Read the coefficients of each polynomial and evaluate the weighted inner product.

## Solution

For $p = 2x + x^{2}$ the coefficients are $(p_{0}, p_{1}, p_{2}) = (0, 2, 1)$, and for $q = 1 + x - x^{2}$ they are $(q_{0}, q_{1}, q_{2}) = (1, 1, -1)$. Then

$$\langle p, q \rangle = (0)(1) + (2)(1) + 3(1)(-1) = 2 - 3 = -1 \neq 0,$$

so the vectors are not orthogonal. The statement is **False**.
