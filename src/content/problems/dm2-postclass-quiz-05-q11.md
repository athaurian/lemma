---
id: "dm2-postclass-quiz-05-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AE (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ae"
question_number: 3
question_label: "3AE"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 6)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan sebuah barisan yang mencakup minimal lima suku pertama hasil konvolusi $F(x) \cdot H(x)$ jika diketahui $F(x)$ adalah turunan pertama dari $G(x)$ dengan: $G(x) = 2x + 3x^2 + 4x^3 + 5x^4 + 6x^5 + \cdots$ dan $H(x) = -x + x^2 - x^3 + x^4 - x^5 + \cdots$.

## Hint

Differentiate $G$ term by term to get $F$, then multiply the two power series. The coefficient of $x^n$ in the product is the convolution sum $\sum_k f_k h_{n-k}$.

## Solution

The generating functions are

$$G(x) = \sum_{n \ge 1}(n+1)x^n = \frac{1}{(1-x)^2} - 1, \qquad H(x) = \frac{-x}{1+x}.$$

Differentiating $G$ term by term,

$$F(x) = G'(x) = 2 + 6x + 12x^2 + 20x^3 + 30x^4 + \cdots$$

The convolution coefficients $c_n = \sum_k f_k h_{n-k}$ are

- $c_1 = 2 \cdot (-1) = -2$.
- $c_2 = 2 \cdot 1 + 6 \cdot (-1) = -4$.
- $c_3 = 2 \cdot (-1) + 6 \cdot 1 + 12 \cdot (-1) = -8$.
- $c_4 = 2 \cdot 1 + 6 \cdot (-1) + 12 \cdot 1 + 20 \cdot (-1) = -12$.
- $c_5 = 2 \cdot (-1) + 6 \cdot 1 + 12 \cdot (-1) + 20 \cdot 1 + 30 \cdot (-1) = -18$.

Therefore

$$F(x)H(x) = -2x - 4x^2 - 8x^3 - 12x^4 - 18x^5 - \cdots$$

and the sequence is $\langle 0, -2, -4, -8, -12, -18, \dots \rangle$, whose first five terms are $0, -2, -4, -8, -12$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Diketahui $F(x) = 2 + 6x + 12x^2 + 20x^3 + 30x^4 + \cdots$

Barisan yang direpresentasikan oleh $F(x)$ adalah $\langle 2,6,12,20,30,\dots \rangle$

Barisan yang direpresentasikan oleh $H(x)$ adalah $\langle 0,-1,1,-1,1-,1,\dots \rangle$

Hasil konvolusi $F(x)$ dan $H(x)$ adalah $-2x - 4x^2 - 8x^3 - 12x^4 + \cdots$.

Barisan yang direpresentasikan oleh hasil konvolusi tersebut adalah (minimal lima suku pertama, barisan tak berhingga): $\langle 0,-2,-4,-8,-12,\dots \rangle$