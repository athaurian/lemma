---
id: "alin-worksheet-npc-asistensi-24-april-2025-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Jarak $u$ ke $v$ sama dengan jarak $v$ ke $u$'
  - key: "b"
    text: 'Jika jarak dari $u$ ke $v$ sama dengan jarak $-v$ ke $u$, maka $u$ dan $v$ orthogonal'
  - key: "c"
    text: 'Jarak $u$ ke $v$ sama dengan nol, maka $u = v$'
  - key: "d"
    text: 'Jarak $u$ ke $v$ sama dengan $2|u|$, maka $u$ dan $v$ berlawanan arah'
correct_choice: "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The scan's handwritten solution shows a counterexample for d with u = (1, 0) and v = (3, 0), where |u - v| = 2 = 2|u| but v is not opposite to u."
---

## Problem

Berikut ini sifat tentang jarak antara dua vektor $u$ dan $v$, kecuali

a. Jarak $u$ ke $v$ sama dengan jarak $v$ ke $u$

b. Jika jarak dari $u$ ke $v$ sama dengan jarak $-v$ ke $u$, maka $u$ dan $v$ orthogonal

c. Jarak $u$ ke $v$ sama dengan nol, maka $u = v$

d. Jarak $u$ ke $v$ sama dengan $2|u|$, maka $u$ dan $v$ berlawanan arah

## Hint

Write every distance as a length of a difference, $d(u, v) = |u - v|$, square both sides, and expand with the dot product. For the exception, try to build a counterexample with parallel vectors.

## Solution

The exception is **d**.

- **a is true.** $|u - v| = |-(v - u)| = |v - u|$.
- **b is true.** $|u - v| = |-v - u| = |-(u + v)| = |u + v|$. Squaring, $|u|^2 - 2u \cdot v + |v|^2 = |u|^2 + 2u \cdot v + |v|^2$, which gives $4u \cdot v = 0$, so $u \perp v$.
- **c is true.** $|u - v| = 0$ forces $u - v = 0$ by positive definiteness, so $u = v$.
- **d is false.** Take $u = (1, 0)$ and $v = (3, 0)$. Then $|u - v| = 2 = 2|u|$, yet $v$ points in the same direction as $u$, not the opposite one. The condition $|u - v| = 2|u|$ does hold when $v = -u$, but it does not force that.
