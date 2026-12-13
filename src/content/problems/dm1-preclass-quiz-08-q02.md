---
id: dm1-preclass-quiz-08-q02
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Pre-Class Quiz 8 (Discrete Mathematics 1)
paper_slug: dm1-preclass-quiz-08
question_number: 2
question_label: '2'
points: 10
language: id
topics:
- sets
difficulty: 2
question_format: true-false
choices:
- key: '1'
  text: $|G \times H| = 12$
- key: '2'
  text: $(-3, 4) \in H \times J$
- key: '3'
  text: $|\mathcal{P}(H \times J)| = 1024$
- key: '4'
  text: $|G \cap J| = 4$
- key: '5'
  text: $|\mathcal{P}(\varnothing)| = 0$
correct_choice:
- BENAR
- SALAH
- BENAR
- SALAH
- SALAH
verification: rubric-verified
source_files:
- md_01/quizzes/preclass_quiz_8.md (Question 2)
rubric_files:
- md_01/quizzes/preclass_quiz_8.md (Question 2 answer key)
has_diagram: false
has_illegible: false
audit_notes:
- SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00).
- Moodle multianswer with five BENAR/SALAH sub-answers. choices lists the five statements and correct_choice lists the official verdict for each statement in order.
- Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them.
duplicate_of: null
also_appeared_in:
- dm1-preclass-quiz-08-q01
---

## Problem

Diketahui beberapa himpunan sebagai berikut:

$G=\{1, 2, 3, 4, 5, 6\}$

$H = \{x \in \mathbb{Z} \mid x^2 = 9\}$

$J=\{x \in \mathbb{Z} \mid -1 \le x \le 3 \}$

Untuk setiap pernyataan berikut, tentukan BENAR atau SALAH.

1. $|G \times H| = 12$
2. $(-3, 4) \in H \times J$
3. $|\mathcal{P}(H \times J)| = 1024$
4. $|G \cap J| = 4$
5. $|\mathcal{P}(\varnothing)| = 0$

## Hint

Write $H$ and $J$ in roster form first. For a product $X \times Y$ the cardinality is $|X| \cdot |Y|$, and the power set of a set with $m$ elements has $2^m$ elements.

## Solution

In roster form $H = \{-3, 3\}$ (the integer solutions of $x^2 = 9$) and $J = \{-1, 0, 1, 2, 3\}$, with $|H| = 2$ and $|J| = 5$.

1. $|G \times H| = |G| \cdot |H| = 6 \cdot 2 = 12$, **BENAR**.
2. $(-3,4) \in H \times J$ requires both $-3 \in H$ and $4 \in J$. The first is true but $4 \notin J$, so the statement is **SALAH**.
3. $|H \times J| = 2 \cdot 5 = 10$, so $|\mathcal{P}(H \times J)| = 2^{10} = 1024$, **BENAR**.
4. $G \cap J = \{1,2,3\}$ has cardinality $3$, not $4$. The statement is **SALAH**.
5. $\mathcal{P}(\varnothing) = \{\varnothing\}$ has one element, $2^0 = 1$, not $0$. The statement is **SALAH**.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 2, state Correct).

Official answer key (verbatim, math in KaTeX):
- $|G \times H| = 12$: BENAR
- $(-3, 4) \in H \times J$: SALAH
- $|\mathcal{P}(H \times J)| = 1024$: BENAR
- $|G \cap J| = 4$: SALAH
- $|\mathcal{P}(\varnothing)| = 0$: SALAH

All five verdicts were re-checked with Python set operations and match.
