---
id: "dm2-postclass-quiz-05-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ab"
question_number: 1
question_label: "1AB"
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

Diberikan barisan-barisan berikut, nyatakan dalam bentuk deret pangkat, kemudian tentukan bentuk tertutup barisan tersebut.

a. [10] $a_n = \langle -4, 8, -16, 32, -64, \dots \rangle$

b. [20] $a_n = \langle 3, 1, 3, 1, 3, 2/5, 7/5, 2/5, 7/5, 2/5, \dots \rangle$

## Hint

Each sequence is a sum of geometric pieces. Use $\frac{1}{1-rx} = \sum_{n \ge 0} r^n x^n$ for the alternating head and $\frac{1}{1-x^2}$ for a tail that repeats with period two.

## Solution

**Part (a).** Consecutive terms multiply by $-2$, so $a_n = -4(-2)^n$ and

$$G(x) = -4 + 8x - 16x^2 + 32x^3 - 64x^4 + \cdots = -4\left(1 - 2x + 4x^2 - 8x^3 + \cdots\right) = -\frac{4}{1+2x}.$$

**Part (b).** The first five terms are $3,1,3,1,3$, and from $n = 5$ on the sequence alternates $2/5, 7/5$. Split off the period-two head

$$b_n = \langle 3,1,3,1,3,1,\dots\rangle = \frac{3+x}{1-x^2}$$

and the tail $c_n = \langle 0,0,0,0,0, -3/5, -8/5, -3/5, -8/5, \dots\rangle$, for which

$$c_n = \frac{x^5\left(-\frac{3}{5} - \frac{8}{5}x\right)}{1-x^2}.$$

Adding the two,

$$G(x) = \frac{3+x}{1-x^2} + \frac{x^5\left(-\frac{3}{5} - \frac{8}{5}x\right)}{1-x^2} = \frac{3 + x - \frac{3}{5}x^5 - \frac{8}{5}x^6}{1-x^2}.$$

Expanding against $1/(1-x^2) = 1 + x^2 + x^4 + \cdots$ returns $3 + x + 3x^2 + x^3 + 3x^4 + \frac{2}{5}x^5 + \frac{7}{5}x^6 + \cdots$, as required.

## Rubric Notes

Point weight printed in the source: 30 points for the whole item, split as 10 + 20 across parts (a) and (b).

Official solution, verbatim (math in KaTeX):

a. Deret pangkat untuk $a_n$ adalah

$$G(x) = -4 + 8x - 16x^2 + 32x^3 - 64x^4 + \cdots$$

$$G(x) = -4(1 - 2x + 4x^2 - 8x^3 + 16x - 32x^5 + \cdots)$$

Jika bentuk tertutup untuk $1 - 2x + 4x^2 - 8x^3 + 16x^4 - 32x^5 + \cdots$ adalah $1/(1+2x)$, maka bentuk tertutup $a_n$ adalah $G(x) = -4 \cdot 1/(1+2x)$.

b. Deret pangkat untuk $a_n = 2 + x + 2x^2 + x^3 + 2x^4 + 2/5 x^5 + 7/5 x^6 + 2/5 x^7 + 7/5 x^8 + \cdots$

$a_n$ diperoleh dari penjumlahan $b_n = \langle 3,1,3,1,3,\dots\rangle$, dan $c_n = \langle 0,0,0,0,0,-3/5,8/5,-3/5,8/5,\dots\rangle$.

$b_n$ diperoleh dari penjumlahan $p_n = \langle 0,1,0,1,0,1,0,\dots\rangle$ dan $q_n = \langle 2,0,2,0,2,0,\dots\rangle$.

Bentuk tertutup $p_n$ adalah $x/(1-x^2)$, sedangkan bentuk tertutup $q_n$ adalah $2/(1-x^2)$.

Dengan demikian, bentuk tertutup $b_n$ adalah $(x+2)/(1-x^2)$.

$c_n$ diperoleh dari penjumlahan $f_n = \langle 0,0,0,0,0,-3/5,-3/5,-3/5,\dots\rangle$ dan $g_n = \langle 0,0,0,0,0,0,11/5,0,11/5,0\dots\rangle$ dengan fungsi pembangkit dalam bentuk tertutup untuk barisan $f_n$ dan $g_n$ secara berurutan adalah $-3/5 x^5 (1/(1-x))$ dan $11/5 x^6 (1/((1-x)^2))$.

Dengan demikian bentuk tertutup untuk $a_n$ adalah $(x+2)/(1-x^2) - 3/5 x^5 (1/(1-x)) + 11/5 x^6 (1/((1-x)^2))$.

[Verification Note: The printed sequence starts $3,1,3,1,3$, while the official power series starts $2+x+2x^2+x^3+2x^4$. The listed $b_n$ and $c_n$ also fail to reproduce the printed terms: $b_6 + c_6 = 3 + 8/5 = 23/5$, not $7/5$, and $g_n = \langle 0,\dots,0,11/5,0,11/5,0,\dots\rangle$ corresponds to $11/5\,x^6/(1-x^2)$, not $11/5\,x^6/(1-x)^2$. The closed form matching the printed sequence is $(3+x-\frac{3}{5}x^5-\frac{8}{5}x^6)/(1-x^2)$.]