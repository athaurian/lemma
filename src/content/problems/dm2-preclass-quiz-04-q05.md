---
id: "dm2-preclass-quiz-04-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 04 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-04"
question_number: 5
question_label: "5"
points: 16
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$a_n = 0$'
  - key: "2"
    text: '$a_n = 2^n$'
  - key: "3"
    text: '$a_n = 2 \cdot 4^n + 3n4^n$'
  - key: "4"
    text: '$a_n = 1$'
  - key: "5"
    text: '$a_n = 4^n$'
  - key: "6"
    text: '$a_n = n^2 4^n$'
  - key: "7"
    text: '$a_n = n4^n$'
  - key: "8"
    text: '$a_n = (-4)^n$'
correct_choice:
  - "1"
  - "3"
  - "5"
  - "7"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 04_ Attempt review.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (16.00/16.00)."
  - "Multiple-select. The review lists the four correct answers explicitly."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Mana saja di antara persamaan berikut yang akan merepresentasikan barisan yang sama dengan yang dibentuk oleh $a_n = 8a_{n-1} - 16a_{n-2}$?

Select one or more:

1. $a_n = 0$
2. $a_n = 2^n$
3. $a_n = 2 \cdot 4^n + 3n4^n$
4. $a_n = 1$
5. $a_n = 4^n$
6. $a_n = n^2 4^n$
7. $a_n = n4^n$
8. $a_n = (-4)^n$

## Hint

Every sequence satisfying the recurrence has the form $(C_1 + C_2 n)r^n$, where $r$ is a root of the characteristic equation $r^2 - 8r + 16 = 0$. Check which options have that shape.

## Solution

The characteristic equation of $a_n = 8a_{n-1} - 16a_{n-2}$ is

$$r^2 - 8r + 16 = (r-4)^2 = 0,$$

so $r = 4$ is a double root and every solution has the form

$$a_n = (C_1 + C_2 n)4^n.$$

Checking each option:

1. $a_n = 0$: take $C_1 = C_2 = 0$. Satisfies.
2. $a_n = 2^n$: base 2 is not a root. Does not satisfy.
3. $a_n = 2 \cdot 4^n + 3n4^n$: take $C_1 = 2$, $C_2 = 3$. Satisfies.
4. $a_n = 1$: a constant $1$ is not of the form $(C_1 + C_2 n)4^n$. Does not satisfy.
5. $a_n = 4^n$: take $C_1 = 1$, $C_2 = 0$. Satisfies.
6. $a_n = n^2 4^n$: the polynomial factor is quadratic in $n$. Does not satisfy.
7. $a_n = n4^n$: take $C_1 = 0$, $C_2 = 1$. Satisfies.
8. $a_n = (-4)^n$: base $-4$ is not a root. Does not satisfy.

Four options satisfy the recurrence, namely 1, 3, 5, and 7.

## Rubric Notes

Point weight printed in the source: 16.00, attempt scored 16.00/16.00 (Question 5, state Correct).

Official correct answers (verbatim from the review): $a_n = 0$, $a_n = n4^n$, $a_n = 4^n$, $a_n = 2 \cdot 4^n + 3n4^n$.

Each option was re-checked with Python by testing whether it satisfies $a_n = 8a_{n-1} - 16a_{n-2}$.