---
id: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Permutasi dan Kombinasi (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi"
question_number: 3
question_label: "3a"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q03.py"
source_files:
  - "md_01/worksheets/5_latihan_permutasi_dan_kombinasi.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The example solutions on the slide omit a comma between x2 and x3 (for example x2 = 5 x3 = 6). They are transcribed exactly as printed."
  - "No rubric or answer key exists for this worksheet. The answer is checked by brute force in the verification script."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Tentukan banyaknya solusi persamaan:

$$x_1 + x_2 + x_3 = 11, \qquad x_1 \ge 0,\ x_2 \ge 0,\ x_3 \ge 0$$

Contoh solusi persamaan:

$$(x_1 = 0,\ x_2 = 5\ x_3 = 6) \qquad (x_1 = 1,\ x_2 = 3\ x_3 = 8) \qquad (x_1 = 11,\ x_2 = 0\ x_3 = 0)$$

Misal ada 3 kotak (yaitu $x_1$, $x_2$, dan $x_3$) dan 11 objek (yaitu angka 1) yang akan didistribusikan ke dalam 3 kotak tersebut. Ada berapa cara memasukkan 11 objek ke dalam 3 kotak ini?

## Hint

Distribute 11 identical objects into 3 boxes. Encode each distribution as a row of 11 ones and 2 bars.

## Solution

Each solution $(x_1, x_2, x_3)$ is a way to put 11 identical objects into 3 boxes, where $x_i$ is the number of objects in box $i$. Write a distribution as a row of 11 ones and 2 bars, for example $1\,1\,|\,1\,1\,1\,1\,1\,|\,1\,1\,1\,1$ encodes $(2, 5, 4)$.

Every arrangement of the 13 symbols (11 ones and 2 bars) gives exactly one solution, and every solution gives exactly one arrangement, so the number of solutions is

$$\binom{11 + 3 - 1}{3 - 1} = \binom{13}{2} = \frac{13 \cdot 12}{2} = \boxed{78}.$$

The count is confirmed by brute force in the verification script.
