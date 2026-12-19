---
id: "dm2-quiz-01-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-quiz-01"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The problem statement is recovered from the solution sheet, which restates it on page 1 before the worked solution."
  - "Academic year and term are printed in the source title (Semester Genap 2022/2023)."
  - "The printed hint is reproduced verbatim. It illustrates notation: $(1011)_{2}$ equals 11 in decimal."
  - "The source writes multiplication as the letter x, rendered here as \\times."
---

## Problem

1. Jawab hasil aritmatika berikut dalam basis tiga, yaitu bilangan bulat yang terdiri dari digit 0, 1, dan 2; contoh $5 = (12)_{3}$.

$$(15)_{8} \times (64)_{16} = \ldots$$

Hint : $(1011)_{2} = 1011$ dalam basis 2 yaitu 11 jika dalam basis desimal

## Hint

Convert both factors to decimal, multiply, then divide repeatedly by 3 and read the remainders bottom-up.

## Solution

Convert each factor to decimal:

$$(15)_{8} = 1 \cdot 8 + 5 = 13, \qquad (64)_{16} = 6 \cdot 16 + 4 = 100.$$

The product is $13 \cdot 100 = 1300$. Convert 1300 to base 3 by repeated division:

$$1300 = 3 \cdot 433 + 1, \quad 433 = 3 \cdot 144 + 1, \quad 144 = 3 \cdot 48 + 0, \quad 48 = 3 \cdot 16 + 0,$$
$$16 = 3 \cdot 5 + 1, \quad 5 = 3 \cdot 1 + 2, \quad 1 = 3 \cdot 0 + 1.$$

Reading the remainders from the last line upward gives $(1210011)_{3}$. Check:

$$1 \cdot 3^{6} + 2 \cdot 3^{5} + 1 \cdot 3^{4} + 0 \cdot 3^{3} + 0 \cdot 3^{2} + 1 \cdot 3 + 1 = 729 + 486 + 81 + 3 + 1 = 1300.$$

So $(15)_{8} \times (64)_{16} = \boxed{(1210011)_{3}}$.

## Rubric Notes

Point weight printed in the source: [25 poin].

Official final answer, verbatim: Maka hasil dalam basis 3 adalah $(1210011)_{3}$.

The rubric converts to decimal first ($(15)_{8} = (13)_{10}$ and $(64)_{16} = (100)_{10}$, product 1300) and then divides repeatedly by 3.

Re-checked with Python: `int("15", 8) * int("64", 16)` is 1300, and 1300 in base 3 is `1210011`.
