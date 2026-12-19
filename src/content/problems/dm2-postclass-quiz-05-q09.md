---
id: "dm2-postclass-quiz-05-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AE (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ae"
question_number: 1
question_label: "1AE"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Diberikan barisan-barisan berikut, nyatakan dalam bentuk deret pangkat, kemudian tentukan bentuk tertutup barisan tersebut.

a. [10] $a_n = \langle -3, 9, -27, 81, -243, 729, \dots \rangle$

b. [20] $a_n = \langle 2,1,2,1,2,1, 3/4, (-1)/4, 3/4, (-1)/4, 3/4, \dots \rangle$

## Hint

Use $\frac{1}{1-rx} = \sum r^n x^n$ for the alternating head and $\frac{1}{1-x^2}$ for a tail that repeats with period two.

## Solution

**Part (a).** Consecutive terms multiply by $-3$, so $a_n = -3(-3)^n$ and

$$G(x) = -3 + 9x - 27x^2 + 81x^3 - 243x^4 + 729x^5 - \cdots = \frac{-3}{1+3x}.$$

**Part (b).** With

$$b_n = \langle 2,1,2,1,2,1,\dots\rangle = \frac{x+2}{1-x^2}, \qquad c_n = \langle 0,0,0,0,0,0,-5/4,-5/4,\dots\rangle = \frac{-\frac{5}{4}x^6}{1-x},$$

the generating function is

$$G(x) = \frac{x+2}{1-x^2} - \frac{\frac{5}{4}x^6}{1-x}.$$

Indeed the coefficient of $x^6$ is $2 - 5/4 = 3/4$ and the coefficient of $x^7$ is $1 - 5/4 = -1/4$, matching the printed sequence.

## Rubric Notes

Point weight printed in the source: 30 points for the whole item, split as 10 + 20 across parts (a) and (b).

Official solution, verbatim (math in KaTeX):

a. Deret pangkat untuk $a_n$ adalah

$$G(x) = -3x + 9x^2 - 27x^3 + 81x^4 - 243x^5 + 729x^6 - \cdots$$

$$G(x) = -3(1 - 3x + 9x^2 - 27x^3 + 81x - 243x^5 + \cdots)$$

Jika bentuk tertutup untuk $1 - 3x + 9x^2 - 27x^3 + 81x - 243x^5 + \cdots$ adalah $1/(1+3x)$, maka bentuk tertutup $a_n$ adalah $G(x) = -3 \cdot 1/(1+3x)$.

b. Deret pangkat untuk $a_n = 2 + x + 2x^2 + x^3 + 2x^4 + x^5 + 3/4 x^6 + (-1/4) x^7 + 3/4 x^8 + (-1/4) x^9 + \cdots$

Diketahui $a_n$ dapat diperoleh dari penjumlahan barisan-barisan berikut:

$b_n = \langle 2,1,2,1,2,1,\dots\rangle$, dan $c_n = \langle 0,0,0,0,0,0,-5/4,-5/4,-5/4,\dots\rangle$.

$b_n$ dapat diperoleh dari penjumlahan barisan

$p_n = \langle 0,1,0,1,0,1,0,\dots\rangle$ dengan $q_n/x = \langle 2,0,2,0,2,0,\dots\rangle$.

Bentuk tertutup $p_n$ adalah $x/(1-x^2)$, sedangkan bentuk tertutup $q_n$ adalah $2/(1-x^2)$.

Dengan demikian, bentuk tertutup $b_n$ adalah $(x+2)/(1-x^2)$.

Bentuk tertutup $c_n$ adalah $-5/4 x^6 (1/(1-x))$.

Dengan demikian bentuk tertutup untuk $a_n$ adalah $(x+2)/(1-x^2) - 5/4 x^6 (1/(1-x))$.

[Verification Note: In part (a) the printed power series starts at $x$, but $a_0 = -3$, so it should start $-3 + 9x - 27x^2 + \cdots$. The exponent 4 is also missing on $81x$ in the second line. In part (b) the second sequence is printed as $q_n/x$ where $q_n$ is meant.]