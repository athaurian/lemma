---
id: "dm2-postclass-quiz-05-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AD (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ad"
question_number: 1
question_label: "1AD"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Diberikan barisan-barisan berikut, nyatakan dalam deret pangkat, kemudian tentukan bentuk tertutup fungsi pembangkit barisan tersebut.

a. [10] $a_n = \langle -2, 4, -8, 16, -32, 64, \dots \rangle$

b. [20] $a_n = \langle 1,5,1,5,1,5, 2/3, 14/3, 2/3, 14/3, 2/3, \dots \rangle$

## Hint

Split each sequence into period-two geometric pieces: pair the terms as $(u_k, v_k)$ and use $\frac{1}{1-x^2} = 1 + x^2 + x^4 + \cdots$ after factoring out the first pair.

## Solution

**Part (a).** Consecutive terms multiply by $-2$, so $a_n = -2(-2)^n$ and

$$G(x) = -2 + 4x - 8x^2 + 16x^3 - 32x^4 + 64x^5 - \cdots = \frac{-2}{1+2x}.$$

**Part (b).** The head repeats the pair $(1,5)$ and from $n = 6$ the pair $(-1/3)$ repeats, so with

$$b_n = \langle 1,5,1,5,1,5,\dots\rangle = \frac{1+5x}{1-x^2}, \qquad c_n = \langle 0,0,0,0,0,0,-1/3,-1/3,\dots\rangle = \frac{-\frac{1}{3}x^6}{1-x},$$

the generating function is

$$G(x) = \frac{1+5x}{1-x^2} - \frac{\frac{1}{3}x^6}{1-x}.$$

Indeed the coefficient of $x^6$ is $1 - 1/3 = 2/3$ and the coefficient of $x^7$ is $5 - 1/3 = 14/3$, matching the printed sequence.

## Rubric Notes

Point weight printed in the source: 30 points for the whole item, split as 10 + 20 across parts (a) and (b).

Official solution, verbatim (math in KaTeX):

a. Deret pangkat untuk $a_n$ adalah

$$G(x) = -2 + 4x - 8x^2 + 16x^3 - 32x^4 + 64x^5 - \cdots$$

$$G(x) = -2(1 - 2x + 4x^2 - 8x^3 + 16x - 32x^5 + \cdots)$$

Jika bentuk tertutup untuk $1 - 2x + 4x^2 - 8x^3 + 16x^4 - 32x^5 + \cdots$ adalah $1/(1+2x)$, maka bentuk tertutup $a_n$ adalah $G(x) = -2 \cdot 1/(1+2x)$.

b. Deret pangkat untuk $a_n = 1 + 5x + x^2 + 5x^3 + x^4 + 5x^5 + 2/3 x^6 + 14/3 x^7 + 2/3 x^8 + 14/3 x^9 + \cdots$

$a_n$ diperoleh dari penjumlahan $b_n = \langle 1,5,1,5,1,5,\dots\rangle$, dan $c_n = \langle 0,0,0,0,0,0,-1/3,-1/3,-1/3,\dots\rangle$.

$b_n$ diperoleh dari penjumlahan $p_n = \langle 1,0,1,0,1,0,\dots\rangle$ dengan $q_n = \langle 0,5,0,5,0,5,0,\dots\rangle$.

Bentuk tertutup $p_n$ adalah $1/(1-x^2)$, sedangkan bentuk tertutup $q_n$ adalah $5x/(1-x^2)$.

Dengan demikian, bentuk tertutup $b_n$ adalah $(1+5x)/(1-x^2)$.

Bentuk tertutup $c_n$ adalah $-1/3 x^6 (1/(1-x))$.

Dengan demikian bentuk tertutup untuk $a_n$ adalah $(1+5x)/(1-x^2) - 1/3 x^6 (1/(1-x))$.

[Verification Note: The second line prints $16x$ where the expansion has $16x^4$ (the following line prints $16x^4$).]