---
id: "dm1-worksheet-latihan-kombinatorik-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q07.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Ada berapa banyak bitstring panjang 7 yang tidak mengandung dua angka 1 berurutan ('11')?

## Hint

Split the valid strings by their last bit to get a Fibonacci-style recurrence.

## Solution

Let $a_n$ be the number of length-$n$ bitstrings that contain no two consecutive 1s. A valid string of length $n$ either ends in 0, in which case its first $n-1$ bits form any valid string, or ends in 1, in which case bit $n-1$ is 0 and the first $n-2$ bits form any valid string. This gives the recurrence

$$a_n = a_{n-1} + a_{n-2},$$

with $a_1 = 2$ (the strings 0 and 1) and $a_2 = 3$ (00, 01, 10). Working upwards,

$$a_3 = 5,\quad a_4 = 8,\quad a_5 = 13,\quad a_6 = 21,\quad a_7 = \boxed{34}.$$

So there are 34 such bitstrings.
