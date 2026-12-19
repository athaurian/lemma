---
id: "dm2-preclass-quiz-02-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 4
question_label: "4"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "7"
  - "1"
  - "4"
  - "11"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (20.00/20.00)."
  - "Four numeric fill-ins labelled p =, q =, r = and s =. correct_choice lists them in that order."
  - "The equations are Moodle MathJax figures, not text. They were recovered from the PDF structure tree alt text, which carries the original TeX, and cross-checked against the printed values."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui sepasang bilangan bulat $a$ dan $b$ dengan ketentuan sebagai berikut:

$$a \cdot b = 2^p \cdot 3^8 \cdot 5^2 \cdot 7^{11}$$

$$\gcd(a,b) = 2^3 \cdot 3^4 \cdot 5^q$$

$$\operatorname{lcm}(a,b) = 2^4 \cdot 3^r \cdot 5 \cdot 7^s$$

Nilai $p$, $q$, $r$, dan $s$ yang memenuhi adalah ...

- $p =$ [Blank]
- $q =$ [Blank]
- $r =$ [Blank]
- $s =$ [Blank]

## Hint

For any two positive integers, $\gcd(a,b) \cdot \operatorname{lcm}(a,b) = a \cdot b$. Compare the exponent of each prime on both sides of that identity.

## Solution

Use the identity

$$\gcd(a,b) \cdot \operatorname{lcm}(a,b) = a \cdot b.$$

On the left side,

$$\gcd(a,b) \cdot \operatorname{lcm}(a,b) = 2^{3+4} \cdot 3^{4+r} \cdot 5^{q+1} \cdot 7^{0+s}.$$

This must equal $a \cdot b = 2^p \cdot 3^8 \cdot 5^2 \cdot 7^{11}$, so the exponents match prime by prime:

- base 2: $p = 3 + 4 = 7$
- base 3: $4 + r = 8$, giving $r = 4$
- base 5: $q + 1 = 2$, giving $q = 1$
- base 7: $s = 11$

Hence $(p, q, r, s) = (7, 1, 4, 11)$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 4, state Correct).

Official accepted values (all four boxes marked correct in the review, in reading order):

- $p = 7$
- $q = 1$
- $r = 4$
- $s = 11$

All values were re-checked with Python: with $p=7$, $q=1$, $r=4$, $s=11$ the product $2^7 \cdot 3^8 \cdot 5^2 \cdot 7^{11}$ equals $\gcd \cdot \operatorname{lcm}$ for the printed data.
