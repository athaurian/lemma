---
id: "dm1-worksheet-latihan-kombinatorik-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q11.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Dari 12 orang yang terdiri dari 8 pria dan 4 wanita akan dibentuk kelompok kerja yang beranggotakan 4 orang. Jika harus terdapat paling sedikit 2 pria dalam kelompok kerja tersebut, ada berapa cara untuk membentuk kelompok kerja tersebut?

## Hint

Split the count by the exact number of men in the group, or subtract the forbidden groups from all groups.

## Solution

Count by the number of men in the group of 4, which must be at least 2.

- 2 men and 2 women: $\binom{8}{2}\binom{4}{2} = 28 \cdot 6 = 168$
- 3 men and 1 woman: $\binom{8}{3}\binom{4}{1} = 56 \cdot 4 = 224$
- 4 men: $\binom{8}{4} = 70$

Summing,

$$168 + 224 + 70 = \boxed{462}.$$

As a check, all groups number $\binom{12}{4} = 495$, and the forbidden ones are 0 men, $\binom{4}{4} = 1$, plus 1 man, $\binom{8}{1}\binom{4}{3} = 32$. Indeed $495 - 1 - 32 = 462$.
