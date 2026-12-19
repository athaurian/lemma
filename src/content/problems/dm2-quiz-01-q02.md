---
id: "dm2-quiz-01-q02"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-quiz-01"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The problem statement is recovered from the solution sheet, which restates it on page 1 before the worked solution."
  - "Academic year and term are printed in the source title (Semester Genap 2022/2023)."
---

## Problem

2. Nyatakan $\gcd(366,94)$ sebagai kombinasi linear 366 dan 94 menggunakan algoritma Euclidean dengan langkah-langkahnya!

## Hint

Run the Euclidean algorithm, then substitute the remainders backward to write the gcd as $366m + 94n$.

## Solution

Run the Euclidean algorithm on 366 and 94:

$$366 = 94 \cdot 3 + 84, \quad 94 = 84 \cdot 1 + 10, \quad 84 = 10 \cdot 8 + 4, \quad 10 = 4 \cdot 2 + 2, \quad 4 = 2 \cdot 2 + 0.$$

The last nonzero remainder is $\gcd(366, 94) = 2$. Work backward to express it as a linear combination:

$$2 = 10 - 4 \cdot 2$$
$$= 10 - (84 - 10 \cdot 8) \cdot 2 = 84 \cdot (-2) + 10 \cdot 17$$
$$= 84 \cdot (-2) + (94 - 84) \cdot 17 = 84 \cdot (-19) + 94 \cdot 17$$
$$= (366 - 94 \cdot 3) \cdot (-19) + 94 \cdot 17 = 366 \cdot (-19) + 94 \cdot 74.$$

Check: $366 \cdot (-19) + 94 \cdot 74 = -6954 + 6956 = 2$.

## Rubric Notes

Point weight printed in the source: [20 poin].

Official final answer, verbatim: $= 366 (-19) + 94 (74)$.

Re-checked with Python: `366 * (-19) + 94 * 74` is 2, equal to `gcd(366, 94)`.
