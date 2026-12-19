---
id: "dm2-preclass-quiz-03-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: 'Kongruensi linear $2x \equiv b \pmod 8$, dengan $b$ merupakan suatu bilangan bulat, belum tentu tidak memiliki solusi.'
  - key: "2"
    text: 'Kongruensi linear $5x \equiv b \pmod{29}$, dengan $b$ merupakan suatu bilangan bulat, pasti memiliki solusi unik pada suatu kelas kongruensi tertentu.'
  - key: "3"
    text: 'Pada kongruensi linear $ax \equiv 9 \pmod m$, jika $\gcd(a,m) = 3$, maka kongruensi linear tersebut tidak memiliki solusi.'
  - key: "4"
    text: 'Pada kongruensi linear $ax \equiv 6 \pmod m$, jika $\gcd(a,m) = 4$, maka kongruensi linear tersebut memiliki tak hingga solusi pada satu atau lebih kelas kongruensinya.'
correct_choice:
  - "1"
  - "2"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (10.00/10.00)."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Dari pernyataan-pernyataan berikut ini, pernyataan mana sajakah yang BENAR?

Select one or more:

1. Kongruensi linear $2x \equiv b \pmod 8$, dengan $b$ merupakan suatu bilangan bulat, belum tentu tidak memiliki solusi.
2. Kongruensi linear $5x \equiv b \pmod{29}$, dengan $b$ merupakan suatu bilangan bulat, pasti memiliki solusi unik pada suatu kelas kongruensi tertentu.
3. Pada kongruensi linear $ax \equiv 9 \pmod m$, jika $\gcd(a,m) = 3$, maka kongruensi linear tersebut tidak memiliki solusi.
4. Pada kongruensi linear $ax \equiv 6 \pmod m$, jika $\gcd(a,m) = 4$, maka kongruensi linear tersebut memiliki tak hingga solusi pada satu atau lebih kelas kongruensinya.

## Hint

For $ax \equiv b \pmod m$, compare $d = \gcd(a,m)$ with $b$. The congruence is solvable exactly when $d \mid b$, in which case its solutions form $d$ classes modulo $m$.

## Solution

The linear congruence $ax \equiv b \pmod m$ is solvable exactly when $d = \gcd(a,m)$ divides $b$. When it is solvable, the solutions form $d$ distinct classes modulo $m$.

1. $2x \equiv b \pmod 8$ has $d = 2$. If $b$ is even it has solutions, and if $b$ is odd it has none, so it is not necessarily unsolvable. **BENAR**.
2. $5x \equiv b \pmod{29}$ has $d = 1$, which divides every $b$, so the solution class modulo 29 is unique. **BENAR**.
3. $ax \equiv 9 \pmod m$ with $\gcd(a,m) = 3$: since $3 \mid 9$, solutions do exist. The statement claims none exist. **SALAH**.
4. $ax \equiv 6 \pmod m$ with $\gcd(a,m) = 4$: since $4 \nmid 6$, the congruence has no solution at all, not an infinite family of classes. **SALAH**.

The true statements are 1 and 2.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 10.00/10.00 (Question 1, state Correct).

Official correct answers (verbatim from the review, in its printed order):

- Kongruensi linear $5x \equiv b \pmod{29}$, dengan $b$ merupakan suatu bilangan bulat, pasti memiliki solusi unik pada suatu kelas kongruensi tertentu.
- Kongruensi linear $2x \equiv b \pmod 8$, dengan $b$ merupakan suatu bilangan bulat, belum tentu tidak memiliki solusi.

All four statements were re-checked with sympy using the gcd criterion.
