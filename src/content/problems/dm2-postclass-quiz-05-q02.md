---
id: "dm2-postclass-quiz-05-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ab"
question_number: 2
question_label: "2AB"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan barisan yang direpresentasikan oleh fungsi pembangkit berikut ini. Nyatakan barisan dalam bentuk deret pangkat yang mencakup setidaknya lima suku pertamanya.

a. [10] $G(x) = -\frac{2}{1+2x}$

b. [20] $G(x) = \frac{5x-1}{1+2x^2}$

## Hint

Expand each denominator as a geometric series, $\frac{1}{1-rx} = \sum (-r)^n x^n$ in part (a) and $\frac{1}{1-rx^2} = \sum (-r)^n x^{2n}$ in part (b), multiply by the numerator, and read off the coefficients.

## Solution

**Part (a).** Since $\frac{1}{1+2x} = \sum_{n \ge 0} (-2x)^n$,

$$G(x) = -2\sum_{n \ge 0}(-2x)^n = -2 + 4x - 8x^2 + 16x^3 - 32x^4 + \cdots,$$

so the sequence is $\langle -2, 4, -8, 16, -32, \dots \rangle$.

**Part (b).** Since $\frac{1}{1+2x^2} = \sum_{n \ge 0} (-2x^2)^n$,

$$G(x) = (5x-1)\left(1 - 2x^2 + 4x^4 - 8x^6 + \cdots\right) = -1 + 5x + 2x^2 - 10x^3 - 4x^4 + 20x^5 + 8x^6 - 40x^7 + \cdots,$$

so the sequence is $\langle -1, 5, 2, -10, -4, 20, 8, -40, \dots \rangle$.

## Rubric Notes

Point weight printed in the source: 30 points for the whole item, split as 10 + 20 across parts (a) and (b).

Official solution, verbatim (math in KaTeX):

a. Bentuk tertutup $1/(1+2x)$ menyatakan barisan geometri dengan rasio -2, yaitu $\langle 1, -2, 8, -16, 32, -64, \dots \rangle$, sehingga jika dikalikan 5 menjadi $\langle 5, -10, 40, -80, 160, \dots \rangle$.

Dengan demikian, deret pangkat dari bentuk tertutup yang diberikan adalah (mencakup minimal lima suku pertama, barisan tak berhingga)

$$G(x) = 5 - 10x + 40x^2 - 80x^3 + 160x^4 - \cdots$$

b. Diketahui $G(x)$ bisa dibentuk dari penjumlahan barisan $5x/(1+2x^2)$ dan $(-1)/(1+2x^2)$.

Bentuk tertutup $5x/(1+2x^2)$ merepresentasikan barisan $\langle 0,5,0,-10,0,40,0,-80,0,\dots \rangle$.

Bentuk tertutup $(-1)/(1+2x^2)$ merepresentasikan barisan $\langle 1,0,-2,0,4,0,-8,0,16,0,\dots \rangle$.

Dengan demikian, deret pangkat dari bentuk tertutup yang diberikan adalah

$$G(x) = 1 + 5x - 2x^2 - 10x^3 + 40x^4 - 8x^5 - 80x^6 + 16x^7 + \cdots$$

Cara lain:

$$\frac{5x-1}{1+2x^2} = (5x-1)\left(1 - 2x^2 + 4x^4 - 8x^6 + 16x^8 - \cdots\right)$$

Kemudian dihitung hasil perkaliannya hingga diperoleh hasil yang sama dengan contoh jawaban pertama.

[Verification Note: Part (a) solves $5/(1+2x)$, not the given $-2/(1+2x)$. The geometric sequence of $1/(1+2x)$ is $\langle 1,-2,4,-8,16,-32,\dots\rangle$. In part (b), $(-1)/(1+2x^2) = \langle -1,0,2,0,-4,0,8,0,-16,0,\dots\rangle$, so every sign in the printed sequence and in the final series is wrong. The correct series is $-1 + 5x + 2x^2 - 10x^3 - 4x^4 + 20x^5 + 8x^6 - 40x^7 + \cdots$.]