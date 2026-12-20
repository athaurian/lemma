---
id: "alin-worksheet-npc-asistensi-24-april-2025-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$|a|^2 = (a \cdot a)$'
  - key: "b"
    text: '$|ka| = k|a|$'
  - key: "c"
    text: '$|a| + |b| = |a + b|$'
  - key: "d"
    text: '$|a - b|^2 = |a|^2 + |b|^2 - 2|a|\,|b|$'
correct_choice: "a"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement is repeated on p. 10 with handwritten notes that mark b as false for k < 0, recall the triangle inequality for c, and correct d to 2(a·b)."
---

## Problem

Berikut ini sifat panjang vektor di ruang Euclid

a. $|a|^2 = (a \cdot a)$

b. $|ka| = k|a|$

c. $|a| + |b| = |a + b|$

d. $|a - b|^2 = |a|^2 + |b|^2 - 2|a|\,|b|$

## Hint

Test each formula on simple vectors, and watch the sign of $k$ in b. Recall the Cauchy-Schwarz inequality $|a \cdot b| \le |a|\,|b|$ for d.

## Solution

Only **a** is a valid property.

- **a.** $|a|^2 = \langle a, a \rangle = a \cdot a$ holds by the definition of the length induced by the dot product.
- **b.** Fails for $k < 0$: with $a \neq 0$ and $k = -1$, $|-a| = |a| \neq -|a|$. The correct identity is $|ka| = |k|\,|a|$.
- **c.** The correct inequality is the triangle inequality $|a + b| \le |a| + |b|$. For $a = (1, 0)$ and $b = (0, 1)$ the left side is $\sqrt{2}$ while the right side is $2$.
- **d.** The correct identity is $|a - b|^2 = |a|^2 + |b|^2 - 2(a \cdot b)$. With the same orthogonal unit vectors, $|a - b|^2 = 2$ but the printed right side is $1 + 1 - 2 = 0$.
