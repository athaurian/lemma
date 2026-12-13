---
id: "dm1-preclass-quiz-11-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 3
question_label: "3"
points: 20
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_11.md"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle quiz attempt-review export (grade 100.00/100.00). The source embeds the official correct answer for every question and feedback for Questions 2-5."
  - "The source prints no academic year or term. Both are Unknown. The attempt dates (November 2026) suggest 2026/2027 odd, but that is not printed in the export."
---

## Problem

Berapa MINIMAL bilangan berbeda yang harus dipilih dari himpunan $S=\{ n \in \mathbb{Z}^+ \mid n < 11\}$ agar dijamin ada sepasang bilangan yang jika ditambahkan akan menghasilkan 11?

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

Group the numbers into the five pairs that sum to 11 and apply the pigeonhole principle.

## Solution

$S = \{1,2,\dots,10\}$. Split $S$ into the five pairs that sum to 11:

$$\{1,10\}, \{2,9\}, \{3,8\}, \{4,7\}, \{5,6\}.$$

Any 6 chosen numbers must place two of them in the same pair, by the pigeonhole principle, and that pair sums to 11. Five numbers do not suffice, since $\{1,2,3,4,5\}$ contains no pair summing to 11. The minimum is $\boxed{6}$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official answer key (verbatim): **Correct answer:** 6

Official feedback (verbatim, formulas in KaTeX, hard line breaks kept):

Tentukan merpati dan sarang\
Merpati = bilangan yang diambil\
Sarang = pasangan bilangan berbeda yang jika ditambahkan menghasilkan 11 yaitu {1,10}, {2,9}, {3,8}, {4, 7}, {5,6}\
Ingin dicari N sedemikian hingga $\lceil N/5 \rceil = 2$\
N terkecil yang memenuhi adalah 6\
Dengan demikian perlu diambil minimal 6 bilangan berbeda agar dijamin ada sepasang bilangan yang jika ditambahkan akan menghasilkan 11.

The source writes the ceiling as `\ceil*{N/5}`, which KaTeX does not support, so it is transcribed as `\lceil N/5 \rceil`.

The answer 6 was re-checked by exhaustive search over all subsets of $S$, and it matches.
