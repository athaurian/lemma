---
id: "dm1-worksheet-latihan-kombinatorik-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 1
question_label: "1a-b"
points: null
language: "id"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q01.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui terdapat 40 mahasiswa di kelas. Berapa banyak cara membentuk empat kelompok yang masing-masing berisi 10 mahasiswa jika:

a. Keempat kelompok dianggap sama

b. Keempat kelompok dianggap berbeda

## Hint

First distribute the students into four labelled groups of ten, which is a multinomial count. For part a, notice that every unordered split was counted once for each of the $4!$ ways of labelling its groups.

## Solution

**Part b (labelled groups).** If the four groups are distinguished, the count is the multinomial coefficient that splits the 40 students into groups of sizes 10, 10, 10 and 10:

$$\binom{40}{10}\binom{30}{10}\binom{20}{10}\binom{10}{10} = \frac{40!}{(10!)^4} = \boxed{4705360871073570227520}.$$

**Part a (identical groups).** When the four groups are considered the same, each split into four groups is counted $4!$ times in the labelled count, once for every way of assigning the four groups to the labels. Hence the number is

$$\frac{40!}{(10!)^4 \cdot 4!} = \frac{4705360871073570227520}{24} = \boxed{196056702961398759480}.$$
