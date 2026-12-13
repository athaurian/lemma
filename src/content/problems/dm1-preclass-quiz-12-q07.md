---
id: "dm1-preclass-quiz-12-q07"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 7
question_label: "7"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
correct_choice: "33075"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
  - "The answer key 33075 confirms the reading of exactly 2 vowels (5 vowel letters, 21 consonants, letters may repeat)."
---

## Problem

Dalam huruf alfabet (A-Z), ada berapa banyak nama yang dapat disusun dari 4 huruf dengan memuat 2 huruf vokal yang tidak saling bersebelahan ?

Note: Nama disusun hanya dengan huruf Kapital

## Hint

Choose the two positions of the vowels among the 4 slots so that they are not adjacent, then fill the vowel slots from the 5 vowels and the remaining slots from the 21 consonants. The answer key corresponds to exactly two vowels, with letter repetition allowed.

## Solution

The alphabet has 26 uppercase letters, of which 5 are vowels (A, E, I, U, O) and 21 are consonants.

First place exactly 2 vowels in 4 positions so that they are not adjacent. The possible position pairs are $\{1,3\}$, $\{1,4\}$ and $\{2,4\}$, so 3 patterns are possible.

For each pattern, each vowel slot can take any of the 5 vowels and each consonant slot any of the 21 consonants, and repetition is allowed:

$$3 \cdot 5^2 \cdot 21^2 = 3 \cdot 25 \cdot 441 = \boxed{33075}.$$

So 33075 names are possible.

## Rubric Notes

Official answer key (verbatim): 33075.

Point weight printed in the source: 15.00 out of 15.00 (Question 7, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python as `3 * 5**2 * 21**2` and matches.
