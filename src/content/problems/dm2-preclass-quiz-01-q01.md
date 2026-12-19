---
id: "dm2-preclass-quiz-01-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 01 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-01"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$38 \mid 1$'
  - key: "2"
    text: '$91 \mid 0$'
  - key: "3"
    text: '$0 \mid 13$'
  - key: "4"
    text: '$17 \mid -357$'
  - key: "5"
    text: '$49 \mid 7$'
correct_choice:
  - "2"
  - "4"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 01_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 partially correct (5.00/10.00, overall grade 85.00/100.00)."
  - "Multiple-select with a printed penalty note. The recorded attempt selected only $17 \\mid -357$, while the review lists $91 \\mid 0$ and $17 \\mid -357$ as the correct answers, i.e. choices 2 and 4."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Pilih semua pernyataan berikut yang bernilai BENAR.

(Catatan: Memilih pernyataan yang salah akan dikenakan pengurangan nilai)

1. $38 \mid 1$
2. $91 \mid 0$
3. $0 \mid 13$
4. $17 \mid -357$
5. $49 \mid 7$

## Hint

$a \mid b$ means $b = ak$ with $k \in \mathbb{Z}$. Try to solve each pair for $k$, and watch the special role of $0$ on each side of the divisibility symbol.

## Solution

Check each statement against the definition: $a \mid b$ exactly when $b = ak$ with $k \in \mathbb{Z}$.

1. $38 \mid 1$: would need $1 = 38k$, impossible for an integer $k$. **SALAH**.
2. $91 \mid 0$: $0 = 91 \cdot 0$. **BENAR**.
3. $0 \mid 13$: would need $13 = 0 \cdot k = 0$, impossible, and division by zero is undefined. **SALAH**.
4. $17 \mid -357$: $-357 = 17 \cdot (-21)$. **BENAR**.
5. $49 \mid 7$: would need $7 = 49k$, impossible for an integer $k$. **SALAH**.

The true statements are $91 \mid 0$ and $17 \mid -357$.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 5.00/10.00 (Question 1, state Partially correct).

Official correct answers (verbatim): $91 \mid 0$, $17 \mid -357$.

The review page also prints "You have correctly selected 1." All five statements were re-checked with Python and match.
