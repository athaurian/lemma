---
id: "alin-quiz-02-2024-q25"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 25
question_label: "25"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Empat'
  - key: 'b'
    text: 'Tiga'
  - key: 'c'
    text: 'Tidak ada inversi'
  - key: 'd'
    text: 'Satu'
  - key: 'e'
    text: 'Dua'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Banyaknya inversi pada permutasi 1 3 2 4 adalah...

a. Empat

b. Tiga

c. Tidak ada inversi

d. Satu

e. Dua

## Hint

An inversion is a pair of positions $i < j$ with $p_i > p_j$.

## Solution

Compare every earlier entry with every later one in $1\,3\,2\,4$: the only pair out of order is $(3,2)$. So there is exactly one inversion, and the answer is d.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: Satu.

Re-checked with SymPy/Python: the inversion count of $(1,3,2,4)$ is $1$.
