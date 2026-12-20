---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$\left(\tfrac{1}{\sqrt{3}},\tfrac{1}{\sqrt{3}},\tfrac{1}{\sqrt{3}}\right)$'
  - key: "b"
    text: '$(1,1,1)$'
  - key: "c"
    text: '$(1,0,0)$'
  - key: "d"
    text: '$\left(\tfrac{1}{\sqrt{2}},0,\tfrac{1}{\sqrt{2}}\right)$'
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini vector satuan, kecuali...

a. $(1/\sqrt{3},1/\sqrt{3},1/\sqrt{3})$

b. $(1,1,1)$

c. $(1,0,0)$

d. $(1/\sqrt{2},0,1/\sqrt{2})$

## Hint

A unit vector has length 1. Compute $|v| = \sqrt{v_1^2+v_2^2+v_3^2}$ for each option.

## Solution

**Answer: b.** A vector is a unit vector when its length is 1.

- a. $\sqrt{\tfrac{1}{3}+\tfrac{1}{3}+\tfrac{1}{3}} = 1$.
- b. $\sqrt{1+1+1} = \sqrt{3} \ne 1$.
- c. $\sqrt{1+0+0} = 1$.
- d. $\sqrt{\tfrac{1}{2}+0+\tfrac{1}{2}} = 1$.

So $(1,1,1)$ is the exception, because its length is $\sqrt{3}$, not 1.
