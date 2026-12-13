---
id: "dm1-preclass-quiz-13-q09"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 9
question_label: "9"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$C(7,2)\cdot3^{5}\cdot(5)^{-2}$'
  - key: "2"
    text: '$C(7,5)\cdot3^{2}\cdot(5)^{-5}$'
  - key: "3"
    text: '$C(7,2)\cdot3^{2}\cdot(5)^{-5}$'
  - key: "4"
    text: '$C(7,5)\cdot3^{5}\cdot(5)^{-2}$'
correct_choice:
  - "1"
  - "4"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 9 partially correct (6.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
  - "The official answer line lists two correct forms, $C(7,5)\\cdot3^{5}\\cdot(5)^{-2}$ and $C(7,2)\\cdot3^{5}\\cdot(5)^{-2}$, which are options 4 and 1. Since $C(7,5)=C(7,2)$, both are numerically equal, and correct_choice records both."
---

## Problem

Koefisien $a^{-4}$ pada penjabaran $\left(\frac{3}{a^2} + \frac{a^3}{5}\right)^{7}$ adalah

## Hint

Use the general term of the binomial expansion and solve for the index $k$ that makes the exponent of $a$ equal to $-4$.

## Solution

The general term is

$$\binom{7}{k}\left(\frac{3}{a^2}\right)^{7-k}\left(\frac{a^3}{5}\right)^{k} = \binom{7}{k}3^{7-k}5^{-k}a^{-2(7-k)+3k} = \binom{7}{k}3^{7-k}5^{-k}a^{5k-14}.$$

The exponent of $a$ is $-4$ when $5k-14 = -4$, so $k = 2$. The coefficient is

$$\binom{7}{2}3^{5}5^{-2} = 21 \cdot 243 \cdot \frac{1}{25} = \boxed{\frac{5103}{25}}.$$

Since $\binom{7}{5} = \binom{7}{2}$, the form $\binom{7}{5}3^{5}5^{-2}$ is equal, so options 1 and 4 are both correct. Options 2 and 3 pair the wrong powers of 3 and 5 with $k = 5$ or $k = 2$.

## Rubric Notes

Official answer key (verbatim): $C(7,5)\cdot3^{5}\cdot(5)^{-2}$, $C(7,2)\cdot3^{5}\cdot(5)^{-2}$.

Point weight printed in the source: 12.00 points, with the attempt scored 6.00/12.00 (Question 9, state Partially correct). The choice list marks option 1 as the recorded selection. No per-step partial-credit scheme is printed. The answer was re-checked with SymPy by expanding $\left(\frac{3}{a^2} + \frac{a^3}{5}\right)^{7}$ and reading the coefficient of $a^{-4}$, which is $\frac{5103}{25} = \binom{7}{2}3^{5}5^{-2}$.
