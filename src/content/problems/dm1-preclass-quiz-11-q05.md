---
id: "dm1-preclass-quiz-11-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 5
question_label: "5"
points: 15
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

Berapa MINIMAL orang yang harus dikumpulkan dalam suatu grup agar dijamin setidaknya terdapat 6 orang dengan inisial nama depan yang sama?

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

Treat the 26 possible initials as holes and the people as pigeons, then apply the generalized pigeonhole principle.

## Solution

Model the 26 initials as holes and the people as pigeons. Among $N$ people, the most frequent initial occurs at least $\lceil N/26 \rceil$ times. We need $\lceil N/26 \rceil = 6$, and the smallest such $N$ is $26 \cdot 5 + 1 = \boxed{131}$. With 130 people, five per initial is still possible, and 131 forces six in one hole.

## Rubric Notes

Point weight printed in the source: 15 points.

Official answer key (verbatim): **Correct answer:** 131

Official feedback (verbatim, formulas in KaTeX, hard line breaks kept):

Jumlah huruf dalam alfabet adalah 26\
Anggap huruf adalah sarang dan orang adalah merpati\
Ingin dicari N sedemikian hingga $\lceil N/26 \rceil = 6$\
N terkecil yang memenuhi adalah 131\
Dengan demikian perlu dikumpulkan 131 orang agar setidaknya terdapat 6 orang yang memiliki inisial nama depan yang sama

The source writes the ceiling as `\ceil*{N/26}`, which KaTeX does not support, so it is transcribed as `\lceil N/26 \rceil`.

The answer 131 was re-checked with the pigeonhole bound, and it matches.
