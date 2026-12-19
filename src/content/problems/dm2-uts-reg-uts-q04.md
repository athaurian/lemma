---
id: "dm2-uts-reg-uts-q04"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 4
question_label: "4"
points: 5
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: 'Jika $k$ bulat positif, maka $\gcd(a + kb, b) = \gcd(a, b)$.'
  - key: "2"
    text: 'Jika $a > b$, maka $\gcd(a!, b!) = b$.'
  - key: "3"
    text: 'Jika $a < 0$, maka $\gcd(0, a) = a$.'
  - key: "4"
    text: 'Jika $c$ adalah bilangan bulat sehingga $c \mid a$ dan $c \mid b$, maka $\gcd(a, b) \mid c$.'
correct_choice:
  - "2"
  - "3"
  - "4"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 4 correct (5.00/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Mana sajakah pernyataan yang **tidak benar** tentang GCD untuk sembarang bilangan bulat $a$ dan $b$?

Select one or more:

1. Jika $k$ bulat positif, maka $\gcd(a + kb, b) = \gcd(a, b)$.
2. Jika $a > b$, maka $\gcd(a!, b!) = b$.
3. Jika $a < 0$, maka $\gcd(0, a) = a$.
4. Jika $c$ adalah bilangan bulat sehingga $c \mid a$ dan $c \mid b$, maka $\gcd(a, b) \mid c$.

## Hint

Recall that $\gcd$ is the greatest common divisor and is always nonnegative, that every common divisor divides it, and that $\gcd(a, b) = \gcd(a - b, b)$ underlies the Euclidean algorithm.

## Solution

1. Any common divisor of $a + kb$ and $b$ divides $(a + kb) - kb = a$, and any common divisor of $a$ and $b$ divides $a + kb$. So the two pairs have the same common divisors and the same gcd. **Benar**.
2. Take $a = 4$ and $b = 3$: $\gcd(4!, 3!) = \gcd(24, 6) = 6 \neq 3$. **Tidak benar**.
3. The gcd is nonnegative, so $\gcd(0, a) = |a| = -a$ for $a < 0$. With $a = -2$ this gives 2, not $-2$. **Tidak benar**.
4. The gcd is a multiple of every common divisor, so $c \mid \gcd(a, b)$, not the other way round. With $a = 12$, $b = 8$, $c = 2$: $\gcd(12, 8) = 4$ and $4 \nmid 2$. **Tidak benar**.

The statements that are not true are 2, 3 and 4.

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 5.00/5.00 (Question 4, state Correct).

Official correct answers, verbatim from the review:

- Jika $a < 0$, maka $\gcd(0, a) = a$.
- Jika $c$ adalah bilangan bulat sehingga $c \mid a$ dan $c \mid b$, maka $\gcd(a, b) \mid c$.
- Jika $a > b$, maka $\gcd(a!, b!) = b$.

Re-checked in Python over integer ranges: $\gcd(a + kb, b) = \gcd(a, b)$ held for every tested pair, and counterexamples confirmed statements 2, 3 and 4 as false.
