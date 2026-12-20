---
id: "alin-worksheet-npc-asistensi-24-april-2025-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source slide prints an (S) marker after the statement; it is an answer annotation, not part of the statement."
  - "The statement is repeated on p. 8 with handwritten working that computes the distance as 12."
---

## Problem

Jarak antara $1 + x^2$ dan $5 + 2x + 7x^2$ dengan fungsi hasil kali dalam sebagai berikut:

$$p(x) = p_0 + p_1 x + p_2 x^2$$

$$q(x) = q_0 + q_1 x + q_2 x^2$$

$$\langle p(x), q(x) \rangle = 2p_0 q_0 + p_1 q_1 + 3p_2 q_2$$

adalah $\sqrt{56}$.

## Hint

The distance is $\|p - q\| = \sqrt{\langle p - q, p - q \rangle}$, not $\sqrt{\langle p, q \rangle}$. Collect the coefficients of $p$ and $q$ first, then compute $\|p\|^2$, $\|q\|^2$ and $\langle p, q \rangle$.

## Solution

**Salah.**

Here $p(x) = 1 + x^2$ gives $(p_0, p_1, p_2) = (1, 0, 1)$ and $q(x) = 5 + 2x + 7x^2$ gives $(q_0, q_1, q_2) = (5, 2, 7)$. With the weighted inner product,

$$\langle p, q \rangle = 2(1)(5) + (0)(2) + 3(1)(7) = 10 + 0 + 21 = 31,$$
$$\|p\|^2 = \langle p, p \rangle = 2(1)^2 + 0^2 + 3(1)^2 = 5,$$
$$\|q\|^2 = \langle q, q \rangle = 2(5)^2 + 2^2 + 3(7)^2 = 50 + 4 + 147 = 201.$$

Therefore

$$d(p, q)^2 = \|p - q\|^2 = \|p\|^2 + \|q\|^2 - 2\langle p, q \rangle = 5 + 201 - 62 = 144,$$

so $d(p, q) = 12$, not $\sqrt{56}$ (indeed $12^2 = 144 \neq 56$).
