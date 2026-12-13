---
id: "dm1-worksheet-latihan-kombinatorik-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 9
question_label: "9a-b"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q09.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (pp. 1-2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Ada 8 pria dan 8 wanita di dalam sebuah kepanitiaan. Pengurus inti dari kepanitiaan tersebut terdiri dari ketua, wakil, sekretaris, dan bendahara. Berapa kemungkinan cara memilih pengurus inti dari kepanitiaan tersebut, jika

a. Ketua harus berasal dari kelompok pria?

b. Ketua dan Wakil harus berasal dari kelompok pria

## Hint

The four positions are distinct, so fill them in order and multiply the number of choices at each step.

## Solution

**Part a.** The chair must be one of the 8 men. After the chair is chosen, the 3 remaining positions are filled in order from the other 15 people, which is $P(15,3) = 15 \cdot 14 \cdot 13 = 2730$ ways. The total is

$$8 \cdot 2730 = \boxed{21840}.$$

**Part b.** If both the chair and the vice-chair are men, the chair has 8 choices, the vice-chair has 7, the secretary has 14 remaining choices, and the treasurer has 13,

$$8 \cdot 7 \cdot 14 \cdot 13 = \boxed{10192}.$$
