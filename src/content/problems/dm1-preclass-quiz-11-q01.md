---
id: "dm1-preclass-quiz-11-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 1
question_label: "1"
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

Penulisan nama variabel pada bahasa pemrograman Python harus dimulai dengan huruf atau karakter "\_", bersifat case-sensitive (umur, Umur, dan UMUR adalah tiga variabel berbeda), dan hanya dapat mengandung karakter alfanumerik atau karakter "\_" (A-z, 0-9, dan \_ ).

Berapa kemungkinan variasi untuk membuat nama variabel dengan panjang 5?

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

Count the first character separately from the remaining four. The first position has fewer allowed characters than the rest.

## Solution

The first character must be a letter or an underscore, giving $26 + 26 + 1 = 53$ choices. Each of the remaining four characters may be a letter, a digit, or an underscore, giving $26 + 26 + 10 + 1 = 63$ choices per position, independently. By the product rule the number of length-5 names is

$$53 \cdot 63^4 = 53 \cdot 15752961 = \boxed{834906933}.$$

## Rubric Notes

Point weight printed in the source: 15 points.

Official answer key (verbatim): **Correct answer:** 834906933

The count was re-checked independently, $53 \cdot 63^4 = 834906933$, and it matches.
