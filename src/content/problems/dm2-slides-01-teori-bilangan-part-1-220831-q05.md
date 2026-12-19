---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 5
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Seorang bayi perlu diimunisasi X pada hari ke-30 kehidupannya. Jika ia lahir pada tanggal 2 Februari 2016, maka ia perlu diimunisasi pada tanggal?

## Hint

February 2016 has 29 days because 2016 is a leap year. Count forward from the birth date.

## Solution

Because 2016 is a leap year, February has 29 days. The birth date, 2 February 2016, is day $1$ of life, which means day $30$ is $29$ days later.

- From 2 February to 29 February is $27$ days, which makes 29 February day $28$ of life.
- Day $29$ is 1 March and day $30$ is 2 March.

The slide's two modular counts agree:
$$(30 + 1) \bmod 29 = 31 \bmod 29 = 2, \qquad 30 \bmod 28 = 2.$$
Both point to the second day of March, which means the baby is immunized on **2 Maret 2016** (2 March 2016).