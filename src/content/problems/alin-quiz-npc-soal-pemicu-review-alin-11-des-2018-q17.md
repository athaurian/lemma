---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q17"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 17
question_label: "17"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Diberikan $f: P^3 \to P^2$ yang didefinisikan

$$f(a_0 + a_1x + a_2x^2 + a_3x^3) = (2a_1 + a_3) + 2a_0x + (a_1 - a_2 + 3a_3)x^2$$

a. Tunjukkan $f$ adalah transformasi linear.
b. Tentukan $f(2+x+2x^2)$

## Hint

Check additivity and homogeneity coefficient by coefficient. For (b), read off $a_0, a_1, a_2, a_3$ and substitute.

## Solution

**a.** Write $p = a_0 + a_1x + a_2x^2 + a_3x^3$, $q = b_0 + b_1x + b_2x^2 + b_3x^3$ and let $c \in \mathbb{R}$.

For additivity, the coefficients of $p + q$ are $a_i + b_i$, so

$$f(p + q) = \left(2(a_1 + b_1) + (a_3 + b_3)\right) + 2(a_0 + b_0)x + \left((a_1 + b_1) - (a_2 + b_2) + 3(a_3 + b_3)\right)x^2.$$

The constant term is the sum of the constant terms of $f(p)$ and $f(q)$, and the same holds for the coefficients of $x$ and $x^2$. Hence $f(p + q) = f(p) + f(q)$.

For homogeneity, the coefficients of $cp$ are $ca_i$, so

$$f(cp) = (2ca_1 + ca_3) + 2ca_0x + (ca_1 - ca_2 + 3ca_3)x^2 = c\,f(p).$$

Therefore $f$ is a linear transformation.

**b.** Here $a_0 = 2$, $a_1 = 1$, $a_2 = 2$, $a_3 = 0$, so

$$f(2 + x + 2x^2) = (2 \cdot 1 + 0) + 2 \cdot 2\,x + (1 - 2 + 3 \cdot 0)x^2 = 2 + 4x - x^2.$$