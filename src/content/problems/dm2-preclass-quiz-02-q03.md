---
id: "dm2-preclass-quiz-02-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 3
question_label: "3"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "55 dan 1197 adalah pasangan bilangan relatif prima"
  - key: "2"
    text: "35, 89, dan 561 adalah kelompok bilangan pairwise relatively prime."
  - key: "3"
    text: "18, 23, dan 147 adalah kelompok bilangan pairwise relatively prime."
  - key: "4"
    text: "238 dan 4851 adalah pasangan bilangan relatif prima"
correct_choice:
  - "1"
  - "2"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (20.00/20.00)."
  - "Multiple-select. The review marks options 1 and 2 as the correct answers."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Dari pernyataan-pernyataan berikut ini, pernyataan mana sajakah yang BENAR?

Select one or more:

**1.** 55 dan 1197 adalah pasangan bilangan relatif prima

**2.** 35, 89, dan 561 adalah kelompok bilangan pairwise relatively prime.

**3.** 18, 23, dan 147 adalah kelompok bilangan pairwise relatively prime.

**4.** 238 dan 4851 adalah pasangan bilangan relatif prima

## Hint

Two numbers are relatively prime when their gcd is 1. A group is pairwise relatively prime when every pair in it has gcd 1, so a single bad pair rules the group out.

## Solution

Compute the gcd of each pair.

1. $\gcd(55, 1197)$: $1197 = 21 \cdot 55 + 42$, $55 = 42 + 13$, $42 = 3 \cdot 13 + 3$, $13 = 4 \cdot 3 + 1$, so the gcd is 1. **BENAR**.
2. $\gcd(35, 89) = 1$, $\gcd(35, 561) = 1$ (since $561 = 16 \cdot 35 + 1$), and $\gcd(89, 561) = 1$. All three pairs are coprime. **BENAR**.
3. $\gcd(18, 147) = 3$, since both are divisible by 3. The group is not pairwise coprime. **SALAH**.
4. $\gcd(238, 4851) = 7$, computed with the Euclidean algorithm. The pair is not relatively prime. **SALAH**.

The true statements are options 1 and 2.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 3, state Correct).

Official correct answers (verbatim from the review page): 55 dan 1197 adalah pasangan bilangan relatif prima, 35, 89, dan 561 adalah kelompok bilangan pairwise relatively prime.

All four options were re-checked with SymPy `gcd`, and the verdicts match.
