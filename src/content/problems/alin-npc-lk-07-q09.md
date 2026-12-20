---
id: "alin-npc-lk-07-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 9
question_label: "B3"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$T(\\mathbf{0}) = \\mathbf{0}$"
  - key: "b"
    text: "$-T(-\\boldsymbol{a}) = T(\\boldsymbol{a})$"
  - key: "c"
    text: "$T(\\boldsymbol{a} - \\boldsymbol{b}) = T(\\boldsymbol{a}) - T(\\boldsymbol{b})$"
  - key: "d"
    text: "$T(\\boldsymbol{a}) = A\\boldsymbol{a}$ untuk suatu matriks A yang berordo $n \\times m$"
  - key: "e"
    text: "Jika $Null(T) = \\{\\mathbf{0}\\}$, maka T bersifat satu-satu"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 8)"
has_diagram: false
---

## Problem

3. Berikut ini sifat transformasi linear $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$, kecuali

a. $T(\mathbf{0}) = \mathbf{0}$

b. $-T(-\boldsymbol{a}) = T(\boldsymbol{a})$

c. $T(\boldsymbol{a} - \boldsymbol{b}) = T(\boldsymbol{a}) - T(\boldsymbol{b})$

d. $T(\boldsymbol{a}) = A\boldsymbol{a}$ untuk suatu matriks A yang berordo $n \times m$

e. Jika $Null(T) = \{\mathbf{0}\}$, maka T bersifat satu-satu

Alasan/penjelasan:

## Hint

Compare the size of the standard matrix of $T: \mathbb{R}^n \to \mathbb{R}^m$ with the size printed in option d.

## Solution

The exception is **d**.

- a is a property of every linear map: $T(\mathbf{0}) = T(\mathbf{0}+\mathbf{0}) = T(\mathbf{0})+T(\mathbf{0})$ gives $T(\mathbf{0}) = \mathbf{0}$.
- b holds because $T(-\boldsymbol{a}) = -T(\boldsymbol{a})$, so $-T(-\boldsymbol{a}) = T(\boldsymbol{a})$.
- c is additivity: $T(\boldsymbol{a}-\boldsymbol{b}) = T(\boldsymbol{a}) + T(-\boldsymbol{b}) = T(\boldsymbol{a}) - T(\boldsymbol{b})$.
- d is false as printed: the standard matrix of $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$ has order $m \times n$ ($m$ rows, $n$ columns), not $n \times m$.
- e is the standard criterion: $T$ is one-to-one if and only if $Null(T) = \{\mathbf{0}\}$.