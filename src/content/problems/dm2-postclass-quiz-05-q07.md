---
id: "dm2-postclass-quiz-05-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AD (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ad"
question_number: 3
question_label: "3AD"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan sebuah barisan yang mencakup minimal lima suku pertama hasil konvolusi $F(x) \cdot H(x)$ jika diketahui $F(x)$ adalah turunan pertama dari $G(x)$ dengan $G(x) = 3x^2 + 4x^3 + 5x^4 + 6x^5 + 7x^6 + \cdots$ dan $H(x) = x - x^2 + x^3 - x^4 + x^5 - \cdots$.

## Hint

Differentiate $G$ term by term to get $F$, then multiply the two power series. The coefficient of $x^n$ in the product is the convolution sum $\sum_k f_k h_{n-k}$.

## Solution

The generating functions are

$$G(x) = \sum_{n \ge 2}(n+1)x^n = \frac{x}{(1-x)^2} + \frac{x}{1-x} - 2x, \qquad H(x) = \frac{x}{1+x}.$$

Differentiating $G$ term by term,

$$F(x) = G'(x) = 6x + 12x^2 + 20x^3 + 30x^4 + 42x^5 + \cdots$$

The convolution coefficients $c_n = \sum_k f_k h_{n-k}$ are

- $c_2 = 6 \cdot 1 = 6$.
- $c_3 = 6 \cdot (-1) + 12 \cdot 1 = 6$.
- $c_4 = 6 \cdot 1 + 12 \cdot (-1) + 20 \cdot 1 = 14$.
- $c_5 = 6 \cdot (-1) + 12 \cdot 1 + 20 \cdot (-1) + 30 \cdot 1 = 16$.
- $c_6 = 6 \cdot 1 + 12 \cdot (-1) + 20 \cdot 1 + 30 \cdot (-1) + 42 \cdot 1 = 26$.

Therefore

$$F(x)H(x) = 6x^2 + 6x^3 + 14x^4 + 16x^5 + 26x^6 + \cdots$$

and the sequence is $\langle 0, 0, 6, 6, 14, 16, 26, \dots \rangle$, whose first five terms are $0, 0, 6, 6, 14$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Diketahui $F(x) = 6x + 12x^2 + 20x^3 + 30x^4 + 42x^5 + \cdots$

Barisan yang direpresentasikan oleh $F(x)$ adalah $\langle 0,6,12,20,30,\dots \rangle$

Barisan yang direpresentasikan oleh $H(x)$ adalah $\langle 0,1,-1,1,-1,1,\dots \rangle$

Hasil konvolusi $F(x)$ dan $H(x)$ adalah $6x^2 + 6x^3 + 14x^4 + 16x^5 + \cdots$.

Barisan yang direpresentasikan oleh hasil konvolusi tersebut adalah (minimal lima suku pertama, barisan tak berhingga): $\langle 0,0,6,6,14,16,\dots \rangle$