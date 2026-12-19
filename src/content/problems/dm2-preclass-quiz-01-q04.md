---
id: "dm2-preclass-quiz-01-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 01 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-01"
question_number: 4
question_label: "4"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$(121)_3 + (32)_6 = (44)_8$'
  - key: "2"
    text: 'Bilangan $(4335)_8$ dan $(8DC)_{16}$ merepresentasikan ekspansi bilangan desimal yang sama.'
  - key: "3"
    text: '$(102)_3 \times (21)_4 = (344)_5$'
  - key: "4"
    text: '$(11101)_2 + (103)_4 = (115)_6$'
  - key: "5"
    text: 'Bilangan $(E1A)_{16}$ dan $(111000011010)_2$ merepresentasikan ekspansi bilangan desimal yang sama.'
correct_choice:
  - "1"
  - "3"
  - "5"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 01_ Attempt review.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (20.00/20.00)."
  - "Multiple-select with a printed penalty note. The recorded attempt selected options 1, 3 and 5, which are exactly the official key."
  - "The numerals and text fragments inside each option are Moodle MathJax figures; they were recovered from the PDF structure tree alt text, which carries the original TeX."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Pilih semua pernyataan berikut yang bernilai BENAR.

(Catatan: Memilih jawaban yang salah akan dikenakan pengurangan nilai)

1. $(121)_3 + (32)_6 = (44)_8$.
2. Bilangan $(4335)_8$ dan $(8DC)_{16}$ merepresentasikan ekspansi bilangan desimal yang sama.
3. $(102)_3 \times (21)_4 = (344)_5$.
4. $(11101)_2 + (103)_4 = (115)_6$.
5. Bilangan $(E1A)_{16}$ dan $(111000011010)_2$ merepresentasikan ekspansi bilangan desimal yang sama.

## Hint

Convert every numeral to base 10, then compare the two sides of each statement as ordinary integers.

## Solution

Convert each numeral to base 10.

1. $(121)_3 = 9+6+1 = 16$ and $(32)_6 = 18+2 = 20$. The sum is $36$, and $(44)_8 = 32+4 = 36$. **BENAR**.
2. $(4335)_8 = 4 \cdot 512 + 3 \cdot 64 + 3 \cdot 8 + 5 = 2269$, while $(8DC)_{16} = 8 \cdot 256 + 13 \cdot 16 + 12 = 2268$. The two numbers differ. **SALAH**.
3. $(102)_3 = 9+2 = 11$ and $(21)_4 = 8+1 = 9$. The product is $99$, and $(344)_5 = 75+20+4 = 99$. **BENAR**.
4. $(11101)_2 = 29$ and $(103)_4 = 16+3 = 19$, so the sum is $48$, but $(115)_6 = 36+6+5 = 47$. **SALAH**.
5. $(E1A)_{16} = 14 \cdot 256 + 1 \cdot 16 + 10 = 3610$ and $(111000011010)_2 = 2048+1024+512+16+8+2 = 3610$. **BENAR**.

The true statements are options 1, 3, and 5.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 4, state Correct).

Official correct answers (verbatim from the review page, math shown in plain notation):

- Bilangan $(E1A)_{16}$ dan $(111000011010)_2$ merepresentasikan ekspansi bilangan desimal yang sama.
- $(121)_3 + (32)_6 = (44)_8$.
- $(102)_3 \times (21)_4 = (344)_5$.

All five options were re-checked with Python by parsing each numeral in its base, and the verdicts match.
