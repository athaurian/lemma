---
id: "alin-worksheet-npc-asistensi-24-april-2025-q04"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints the first a in bold and the second in italics; both denote the same vector."
  - "The slide prints an (S) marker after the statement, but the statement is true and the class notes on the same page prove it; the marker appears to be an error."
---

## Problem

Diketahui bahwa $|\mathbf{a}| = 0$, maka $a = 0$.

## Hint

Write the length through the inner product as $|a| = \sqrt{\langle a, a \rangle}$. Then recall the positive-definiteness axiom.

## Solution

**Benar.**

By definition of the length induced by an inner product, $|a| = \sqrt{\langle a, a \rangle}$. If $|a| = 0$, then

$$\langle a, a \rangle = |a|^2 = 0.$$

Positive definiteness says $\langle a, a \rangle \ge 0$, with $\langle a, a \rangle = 0$ only for $a = 0$. Hence $a = 0$, the zero vector. In coordinates $a = (a_1, \dots, a_n)$ this is the observation that

$$a_1^2 + a_2^2 + \cdots + a_n^2 = 0$$

forces $a_1 = \dots = a_n = 0$. The second $a$ in the printed statement is typeset in italics, but it denotes the same vector.
