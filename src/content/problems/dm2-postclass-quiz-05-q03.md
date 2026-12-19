---
id: "dm2-postclass-quiz-05-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ab"
question_number: 3
question_label: "3AB"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan sebuah barisan yang mencakup minimal lima suku pertama hasil konvolusi $F(x) \cdot H(x)$ jika diketahui $F(x)$ adalah turunan pertama dari $G(x)$ dengan: $G(x) = 2x^2 + 3x^3 + 4x^4 + 5x^5 + 6x^6 + \cdots$ dan $H(x) = -x + x^2 - x^3 + x^4 - x^5 + \cdots$.

## Hint

Differentiate $G$ term by term to get $F$, then multiply the two power series. The coefficient of $x^n$ in the product is the convolution sum $\sum_k f_k h_{n-k}$.

## Solution

Write the two generating functions in closed form:

$$G(x) = \sum_{n \ge 2} n x^n = \frac{x}{(1-x)^2} - x, \qquad H(x) = -x + x^2 - x^3 + \cdots = \frac{-x}{1+x}.$$

Differentiating $G$ term by term,

$$F(x) = G'(x) = 4x + 9x^2 + 16x^3 + 25x^4 + 36x^5 + \cdots = \frac{1+x}{(1-x)^3} - 1.$$

The convolution coefficients $c_n = \sum_k f_k h_{n-k}$ for the first terms are

- $c_2 = 4 \cdot (-1) = -4$.
- $c_3 = 4 \cdot 1 + 9 \cdot (-1) = -5$.
- $c_4 = 4 \cdot (-1) + 9 \cdot 1 + 16 \cdot (-1) = -11$.
- $c_5 = 4 \cdot 1 + 9 \cdot (-1) + 16 \cdot 1 + 25 \cdot (-1) = -14$.
- $c_6 = 4 \cdot (-1) + 9 \cdot 1 + 16 \cdot (-1) + 25 \cdot 1 + 36 \cdot (-1) = -22$.

Therefore

$$F(x)H(x) = -4x^2 - 5x^3 - 11x^4 - 14x^5 - 22x^6 - \cdots$$

and the sequence is $\langle 0, 0, -4, -5, -11, -14, -22, \dots \rangle$, whose first five terms are $0, 0, -4, -5, -11$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Diketahui $F(x) = 4x + 9x^2 + 16x^3 + 25x^4 + 36x^5 + \cdots$

Barisan yang direpresentasikan oleh $F(x)$ adalah $\langle 0,4,9,16,25,\dots \rangle$

Barisan yang direpresentasikan oleh $H(x)$ adalah $\langle 0,-1,1,-1,1,-1,\dots \rangle$

Hasil konvolusi $F(x)$ dan $H(x)$ adalah $-4x^2 - 5x^3 - 11x^4 + \cdots$.

Barisan yang direpresentasikan oleh hasil konvolusi tersebut adalah (minimal lima suku pertama, barisan tak berhingga): $\langle 0,0,-4,-5,-11,\dots \rangle$