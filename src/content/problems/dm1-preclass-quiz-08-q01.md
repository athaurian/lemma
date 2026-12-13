---
id: dm1-preclass-quiz-08-q01
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Pre-Class Quiz 8 (Discrete Mathematics 1)
paper_slug: dm1-preclass-quiz-08
question_number: 1
question_label: '1'
points: 10
language: id
topics:
- sets
difficulty: 2
question_format: true-false
choices:
- key: '1'
  text: $K = L$
- key: '2'
  text: $K \in M$
- key: '3'
  text: $\{a, b\} \subseteq M$
- key: '4'
  text: $\{\varnothing, \{1\}\} \in N$
- key: '5'
  text: $\{K\} \subset M$
correct_choice:
- BENAR
- SALAH
- BENAR
- SALAH
- SALAH
verification: rubric-verified
source_files:
- md_01/quizzes/preclass_quiz_8.md (Question 1)
rubric_files:
- md_01/quizzes/preclass_quiz_8.md (Question 1 answer key)
has_diagram: false
has_illegible: false
audit_notes:
- SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00).
- Moodle multianswer with five BENAR/SALAH sub-answers. choices lists the five statements and correct_choice lists the official verdict for each statement in order.
- Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them.
duplicate_of: dm1-preclass-quiz-08-q02
also_appeared_in:
- dm1-preclass-quiz-08-q02
---

## Problem

Diketahui beberapa himpunan sebagai berikut:

$K=\{1, 2, 3\}$

$L=\{3, 2, 1, 2\}$

$M=\{a, b, 3, \{1, 2\}, \{a, b\}, \{K\}\}$

$N=\{\varnothing, \{\varnothing\}, \{1\}, \{\{1\}\}\}$

Untuk setiap pernyataan berikut, tentukan BENAR atau SALAH.

1. $K = L$
2. $K \in M$
3. $\{a, b\} \subseteq M$
4. $\{\varnothing, \{1\}\} \in N$
5. $\{K\} \subset M$

## Hint

Set equality ignores order and repetition. Rewrite each set in roster form first. For membership, ask whether the whole object on the left is listed as one element of the right set, and for subset, ask whether every element of the left set already belongs to the right set.

## Solution

First rewrite the sets. $L = \{3,2,1,2\}$ has the same elements as $\{1,2,3\}$, so $L = K = \{1,2,3\}$. The elements of $M$ are $a$, $b$, $3$, $\{1,2\}$, $\{a,b\}$ and $\{K\} = \{\{1,2,3\}\}$. The elements of $N$ are $\varnothing$, $\{\varnothing\}$, $\{1\}$ and $\{\{1\}\}$.

1. $K = L$ is **BENAR** because both sets equal $\{1,2,3\}$.
2. $K \in M$ is **SALAH**. The set $\{1,2,3\}$ is not one of the six elements of $M$, and $\{K\} = \{\{1,2,3\}\}$ is a different object from $K$.
3. $\{a,b\} \subseteq M$ is **BENAR** because $a \in M$ and $b \in M$. The set $\{a,b\}$ also happens to be an element of $M$, but the subset test only inspects its elements.
4. $\{\varnothing, \{1\}\} \in N$ is **SALAH**. The object $\{\varnothing,\{1\}\}$ is a two-element set, and it differs from each of the four elements of $N$, namely $\varnothing$, $\{\varnothing\}$, $\{1\}$ and $\{\{1\}\}$.
5. $\{K\} \subset M$ is **SALAH**. A subset $\{K\} \subseteq M$ would require $K \in M$, which fails by item 2, so $\{K\}$ is not a subset of $M$.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 1, state Correct).

Official answer key (verbatim, math in KaTeX):
- $K = L$: BENAR
- $K \in M$: SALAH
- $\{a, b\} \subseteq M$: BENAR
- $\{\varnothing, \{1\}\} \in N$: SALAH
- $\{K\} \subset M$: SALAH

All five verdicts were re-checked with Python set operations and match.
