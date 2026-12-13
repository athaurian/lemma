---
id: "dm1-worksheet-latihan-kombinatorik-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q05.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Ada berapa banyak bitstring panjang 8 yang diawali ‘01’ dan diakhiri ‘11’?

## Hint

The required prefix and suffix occupy fixed positions, so only the middle positions are free.

## Solution

A length-8 bitstring has positions 1 to 8. The condition fixes positions 1 and 2 to 0 and 1, and positions 7 and 8 to 1 and 1. The prefix and the suffix do not overlap, so positions 3 to 6 remain free. Each of these four positions can be 0 or 1 independently, which gives

$$2^4 = \boxed{16}$$

bitstrings.
