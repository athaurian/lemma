---
id: "dm1-worksheet-latihan-kombinatorik-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q04.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The code is read as a three-character digit string, so a leading zero is allowed and there are $10 \\cdot 9 \\cdot 8 = 720$ codes. If the code were required to be a three-digit number, there would be $9 \\cdot 9 \\cdot 8 = 648$ codes and the answer would be 3241."
---

## Problem

Sebuah program komputer menghasilkan kode acak sepanjang tiga digit angka tanpa ada perulangan di setiap kode yang dihasilkan. Berapakah jumlah kode minimal yang harus dihasilkan agar setidaknya dihasilkan enam kode identik?

## Hint

Count the possible codes first, then apply the pigeonhole principle with five copies of each code as the worst case.

## Solution

A code has three distinct digits chosen in order from the ten digits. The number of possible codes is

$$10 \cdot 9 \cdot 8 = 720.$$

By the pigeonhole principle, five codes of every kind can be produced without any six being identical, which is $5 \cdot 720 = 3600$ codes. The next code, the 3601st, must repeat one of the 720 codes for the sixth time. Hence the minimal number is

$$5 \cdot 720 + 1 = \boxed{3601}.$$
