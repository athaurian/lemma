---
id: "dm1-worksheet-latihan-kombinatorik-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q06.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Ada berapa banyak bitstring panjang 10 yang diawali '000' atau diakhiri '11'?

## Hint

Count the two conditions separately, then subtract the strings that satisfy both.

## Solution

Let $A$ be the set of length-10 bitstrings that start with 000 and $B$ the set that end with 11.

- In $A$ the first three bits are fixed, so $|A| = 2^7 = 128$.
- In $B$ the last two bits are fixed, so $|B| = 2^8 = 256$.
- In $A \cap B$ both fixed blocks are present and they do not overlap, so $|A \cap B| = 2^{10-3-2} = 2^5 = 32$.

By inclusion-exclusion,

$$|A \cup B| = |A| + |B| - |A \cap B| = 128 + 256 - 32 = \boxed{352}.$$
