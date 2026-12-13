---
id: "dm1-preclass-quiz-13-q02"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
correct_choice:
  - "531441"
  - "10077696"
  - "531441"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 marked Complete and Not graded, so points is null."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
  - "The export embeds the recorded attempt answers inline ('Jawaban: terdapat ... cara') after each sub-question. They were removed from the problem statement and are listed in the rubric notes."
  - "The literal wording of sub-questions 2 and 3 admits other readings, but the official keys correspond to functions from workers to jobs ($6^9$) and from jobs to workers ($9^6$)."
---

## Problem

Diketahui terdapat 6 pekerjaan (berbeda) dan 9 orang pekerja (berbeda). Tentukan banyak cara untuk memetakan pekerjaan kepada pekerja jika:

Perhatikan bahwa jawaban untuk setiap soal berikut ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

1. setiap pekerjaan dikerjakan oleh tepat satu pekerja.
2. setiap pekerjaan dapat dikerjakan oleh lebih dari satu pekerja.
3. setiap pekerja dapat mengerjakan lebih dari satu pekerjaan.

## Hint

Match each condition to a direction of the mapping. Assigning each job to one worker yields $9^6$, while assigning each worker to one job yields $6^9$.

## Solution

**1. Each job is done by exactly one worker.** Each of the 6 jobs chooses one of the 9 workers:

$$9^6 = \boxed{531441}.$$

**2. A job may be done by more than one worker.** Count functions from workers to jobs. Each of the 9 workers takes exactly one job, which lets a job receive more than one worker:

$$6^9 = \boxed{10077696}.$$

**3. A worker may do more than one job.** Count functions from jobs to workers. Each of the 6 jobs takes exactly one worker:

$$9^6 = \boxed{531441}.$$

## Rubric Notes

Official answers in source order: 1) $531441$, 2) $10077696$, 3) $531441$. The question is marked "Not graded", so no point weight applies.

Recorded attempt answers in the export: 1) $531441$ (correct), 2) $18014398509481984$ (incorrect), 3) $18014398509481984$ (incorrect). The value $18014398509481984 = 2^{54}$.

SymPy check: $9^6 = 531441$ and $6^9 = 10077696$.
