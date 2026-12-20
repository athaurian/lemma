---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 5
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$(-18,2)$'
  - key: "b"
    text: '$(2,-18)$'
  - key: "c"
    text: '$(1,0)$'
  - key: "d"
    text: '$(0,1)$'
  - key: "e"
    text: '$(1,1)$'
correct_choice: "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Vektor berikut ini yang orthogonal dengan $(1,9)$ adalah...

a. $(-18,2)$

b. $(2,-18)$

c. $(1,0)$

d. $(0,1)$

e. $(1,1)$

## Hint

Two vectors in $R^2$ are orthogonal exactly when their dot product is zero. For $u = (u_1,u_2)$ compute $u \cdot (1,9) = u_1 + 9u_2$.

## Solution

**Answer: a.** A vector $u = (u_1,u_2)$ is orthogonal to $(1,9)$ exactly when $u \cdot (1,9) = u_1 + 9u_2 = 0$. Checking each option:

- a. $(-18,2)$: $-18 + 9 \cdot 2 = 0$, orthogonal.
- b. $(2,-18)$: $2 + 9(-18) = -160 \ne 0$.
- c. $(1,0)$: $1 \ne 0$.
- d. $(0,1)$: $9 \ne 0$.
- e. $(1,1)$: $10 \ne 0$.

Only $(-18,2)$ has dot product zero with $(1,9)$.
