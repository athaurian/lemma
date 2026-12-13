---
id: "dm1-worksheet-latihan-kombinatorik-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q10.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Di dalam sebuah showroom, terdapat 6 mobil berbeda dan 5 sepeda motor berbeda. Tentukan banyaknya cara untuk memilih 4 kendaraan dari showroom tersebut sehingga keempat kendaraan tersebut terdiri dari 2 mobil dan 2 sepeda motor.

## Hint

Choose the two cars and the two motorcycles independently, then multiply.

## Solution

Choose 2 of the 6 cars and 2 of the 5 motorcycles. The choices are independent, so

$$\binom{6}{2}\binom{5}{2} = 15 \cdot 10 = \boxed{150}.$$
