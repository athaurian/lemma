---
id: "dm1-preclass-quiz-13-q07"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 7
question_label: "7"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "short-answer"
correct_choice: "2002"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 7 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
---

## Problem

Sebuah toko kue menjual 10 jenis kue (bolu, apem, donat, dll) dengan stok tak terbatas. Ada berapa cara memilih 8 kue dimana minimal terdapat 3 kue apem di dalamnya jika urutan pengambilan tidak diperhatikan? isi dengan angka akhir.

## Hint

Split by the number of apem cakes. For $k \ge 3$ apem, the other $8-k$ cakes form a multiset from the remaining 9 types.

## Solution

With $k$ apem cakes, the other $8-k$ cakes are chosen from 9 types with repetition, which counts $\binom{(8-k)+8}{8} = \binom{16-k}{8-k}$ ways. Summing for $k = 3,\dots,8$:

$$\sum_{k=3}^{8}\binom{16-k}{8-k} = 1287+495+165+45+9+1 = \boxed{2002}.$$

Equivalently, subtract the cases with fewer than 3 apem from all selections:

$$\binom{17}{9} - \left(\binom{16}{8}+\binom{15}{7}+\binom{14}{6}\right) = 24310-(12870+6435+3003) = 2002.$$

## Rubric Notes

Official answer key (verbatim): 2002.

Point weight printed in the source: 12.00 out of 12.00 (Question 7, state Correct). No partial-credit scheme is printed. The answer was re-checked with SymPy by evaluating $\sum_{k=3}^{8}\binom{16-k}{8-k}$ and $\binom{17}{9}-\binom{16}{8}-\binom{15}{7}-\binom{14}{6}$, both equal to 2002.
