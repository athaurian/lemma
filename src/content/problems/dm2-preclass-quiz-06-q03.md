---
id: "dm2-preclass-quiz-06-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 06 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-06"
question_number: 3
question_label: "3"
points: 15
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "4"
  - "4"
  - "19"
  - "13"
  - "2"
  - "13"
  - "4"
  - "2"
  - "3"
  - "13"
  - "19"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 06_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 partially correct (11.25/15.00)."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 200-300 DPI page renders and cross-checked against the span dump."
  - "The attempt's submitted values inside the answer boxes were replaced by [Blank] placeholders, and the accepted values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Berapa banyaknya cara menempatkan 19 bola identik ke dalam 4 kotak tidak identik jika setiap kotak terdapat minimal 2 bola?

Misalkan setiap kotak direpresentasikan sebagai $k_1$ hingga $k_{[Blank]}$, maka permasalahan ini dapat diformulasikan ke dalam persamaan $k_1 + k_2 + \dots + k_{[Blank]} = [Blank]$.

- Berdasarkan syarat minimal jumlah bola dalam setiap kotak, maka setiap kotak maksimal terdapat [Blank] bola, sehingga berlaku $[Blank] \le k_i \le [Blank]$, untuk $i = 1, 2, \dots, [Blank]$.

- Setiap kotak dapat direpresentasikan dalam sebuah deret pangkat berhingga, yaitu $z^{[Blank]} + z^{[Blank]} + \dots + z^{[Blank]}$.

- Banyaknya cara menempatkan 19 bola identik ke dalam 4 kotak tidak identik dengan setiap kotak terdapat minimal 2 bola sama halnya mencari nilai koefisien dari $z^{[Blank]}$ pada bentuk deret pangkat yang disebutkan pada poin sebelumnya.

## Hint

Shift each box by its minimum, $k_i = 2 + m_i$. The equation becomes $m_1+m_2+m_3+m_4 = 11$ with $m_i \ge 0$, and the upper bound on each box never binds at this total.

## Solution

With $k_i = 2 + m_i$ and $m_i \ge 0$,

$$
k_1+k_2+k_3+k_4 = 19 \iff m_1+m_2+m_3+m_4 = 11.
$$

A single box can hold at most $19 - 3 \cdot 2 = 13$ balls, so $k_i \le 13$, that is $m_i \le 11$, which is automatic when the four parts sum to 11.

By stars and bars, the number of solutions is

$$
\binom{11+4-1}{4-1} = \binom{14}{3} = 364.
$$

Equivalently, this is the coefficient of $z^{19}$ in $\left(z^2+z^3+\dots+z^{13}\right)^4$.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 11.25/15.00 (Question 3, state Partially correct: "You have correctly answered 3 part(s) of this question").

Official accepted values (verbatim from the review, in printed order):

- "One possible correct answer is: 4, 4, 19" (variable names and total)
- "One possible correct answer is: 13, 2, 13, 4" (maximum, minimum, maximum, last index)
- "One possible correct answer is: 2, 3, 13" (exponents of the finite series)
- "One possible correct answer is: 19" (exponent whose coefficient is sought)

The attempt entered 13 for the last exponent and was marked wrong. The total number of ways (364) is not printed in the source and was computed here, matching both the stars-and-bars count and the coefficient extraction.