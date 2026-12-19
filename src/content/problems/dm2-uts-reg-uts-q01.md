---
id: "dm2-uts-reg-uts-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 1
question_label: "1"
points: 5
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 1 correct (5.00/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
  - "The answer box in the review is clipped. The printed key reads 2^10.3^5.5^2.7.11."
---

## Problem

Faktorisasi prima dari $12!$ (12 faktorial) adalah $\ldots$.

(Tuliskan faktorisasi dari faktor prima terkecil hingga terbesar. Gunakan caret untuk operasi pangkat, dan titik untuk operasi perkalian. **Jangan** gunakan spasi. Contoh: faktorisasi prima dari 60 adalah 2^2.3.5).

## Hint

Count the exponent of each prime $p$ in $12!$ with Legendre's formula, the sum of $\lfloor 12/p^k \rfloor$ over $k \ge 1$, then list the primes from smallest to largest.

## Solution

Every prime factor of $12!$ comes from one of the numbers $1$ through $12$. For a prime $p$, the exponent of $p$ in $12!$ is

$$\sum_{k \ge 1} \left\lfloor \frac{12}{p^k} \right\rfloor.$$

- $p = 2$: $\lfloor 12/2 \rfloor + \lfloor 12/4 \rfloor + \lfloor 12/8 \rfloor = 6 + 3 + 1 = 10$
- $p = 3$: $4 + 1 = 5$
- $p = 5$: $2$
- $p = 7$: $1$
- $p = 11$: $1$

Therefore $12! = 2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11$, which in the requested caret notation is 2^10.3^5.5^2.7.11 (no spaces).

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 5.00/5.00 (Question 1, state Correct).

Official answer, verbatim: The correct answer is: 2^10.3^5.5^2.7.11

Cross-checked with sympy: factorint(factorial(12)) gives {2: 10, 3: 5, 5: 2, 7: 1, 11: 1} and the product is 479001600.
