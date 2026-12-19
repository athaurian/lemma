---
id: "dm2-postclass-quiz-05-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AE (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ae"
question_number: 4
question_label: "4AE"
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
  - "The printed problem number 4 is missing in this variant; the label 4AE follows the position in the item order."
---

## Problem

Barisan $a_n$ diperoleh dari hasil penjumlahan barisan $b_n = (-2) \cdot 5^n$ dan $c_n = -3n$ dengan $n \ge 0$. Tentukan fungsi pembangkit dalam bentuk tertutup yang sesuai untuk barisan $a_n$. Nyatakan bentuk tertutup dalam penyebut yang sama.

## Hint

Use $\sum r^n x^n = \frac{1}{1-rx}$ and $\sum n x^n = \frac{x}{(1-x)^2}$, then add over the common denominator $(1-5x)(1-x)^2$.

## Solution

The component generating functions are

$$B(x) = \sum_{n \ge 0}(-2)5^n x^n = \frac{-2}{1-5x}, \qquad C(x) = \sum_{n \ge 0}(-3n) x^n = \frac{-3x}{(1-x)^2}.$$

Adding over the common denominator $(1-5x)(1-x)^2$,

$$A(x) = \frac{-2}{1-5x} - \frac{3x}{(1-x)^2} = \frac{-2(1-x)^2 - 3x(1-5x)}{(1-5x)(1-x)^2} = \frac{-2 + x + 13x^2}{(1-5x)(1-x)^2}.$$

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Barisan $5^n$ dapat direpresentasikan ke dalam bentuk tertutup $1/(1-5x)$ sehingga barisan $b_n$ dapat dinyatakan ke dalam bentuk tertutup $-2/(1-5x)$.

Barisan $-3n$ yaitu $\langle 0,-3,-6,-9,-12,-15,\dots \rangle$, dapat direpresentasikan ke $(-3x)/((1-x)^2)$.

Dengan demikian barisan $a_n$ dapat direpresentasikan ke dalam bentuk tertutup

$$\frac{-2}{1-5x} + \frac{(-3x)}{(1-x)^2} = \frac{-2(1-x)^2 - 3x(1-5x)}{(1-5x)(1-x)^2}.$$