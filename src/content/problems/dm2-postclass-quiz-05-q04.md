---
id: "dm2-postclass-quiz-05-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ab"
question_number: 4
question_label: "4AB"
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

Barisan $a_n$ diperoleh dari hasil penjumlahan barisan $b_n = (-2) \cdot 7^n$ dan $c_n = 2n$ dengan $n \ge 0$. Tentukan fungsi pembangkit dalam bentuk tertutup yang sesuai untuk barisan $a_n$. Nyatakan bentuk tertutup dalam penyebut yang sama.

## Hint

Use $\sum r^n x^n = \frac{1}{1-rx}$ and $\sum n x^n = \frac{x}{(1-x)^2}$, then add the two generating functions over the common denominator $(1-7x)(1-x)^2$.

## Solution

The two component sequences have generating functions

$$B(x) = \sum_{n \ge 0} (-2) 7^n x^n = \frac{-2}{1-7x}, \qquad C(x) = \sum_{n \ge 0} 2n x^n = \frac{2x}{(1-x)^2}.$$

Adding and putting both fractions over the common denominator $(1-7x)(1-x)^2$,

$$A(x) = \frac{-2}{1-7x} + \frac{2x}{(1-x)^2} = \frac{-2(1-x)^2 + 2x(1-7x)}{(1-7x)(1-x)^2} = \frac{-2 + 6x - 16x^2}{(1-7x)(1-x)^2}.$$

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Barisan $7^n$ dapat direpresentasikan ke dalam bentuk tertutup $1/(1-7x)$ sehingga barisan $b_n$ dapat dinyatakan ke dalam bentuk tertutup $-2/(1-7x)$.

Barisan $2n$ adalah $\langle 0,2,4,6,8,10,12,\dots \rangle$, dapat direpresentasikan ke dalam $2x/((1-x)^2)$.

Dengan demikian barisan $a_n$ dapat direpresentasikan ke dalam bentuk tertutup

$$\frac{-2}{1-7x} + \frac{2x}{(1-x)^2} = \frac{-2(1-x)^2 + 2x(1-7x)}{(1-7x)(1-x)^2}.$$