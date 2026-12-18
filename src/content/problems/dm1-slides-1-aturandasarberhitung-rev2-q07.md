---
id: "dm1-slides-1-aturandasarberhitung-rev2-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 7
question_label: "Latihan Soal 1"
points: null
language: "id"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q07.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide presents this as 'Latihan Soal 1' with two complete solutions, which were used as the source for the solution here."
  - "The statement carries no question mark in the source, and none was added."
  - "The Indonesian vowel set is a, i, u, e, o (5 letters), so there are 21 consonants."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Ada berapa susunan huruf alfabet panjang 5 huruf yang mengandung setidaknya satu huruf hidup dan huruf tidak boleh diulang

## Hint

Count all length-5 arrangements without repetition and subtract the arrangements that use only consonants. A second way splits the arrangements by the number of vowels.

## Solution

The 26-letter alphabet supplies 5 vowels (the five Indonesian vowel letters) and 21 consonants, and letters may not repeat.

**Method 1 (complement).** The total number of length-5 arrangements without repetition is

$$26 \cdot 25 \cdot 24 \cdot 23 \cdot 22 = 7893600.$$

Arrangements with no vowel use only consonants:

$$21 \cdot 20 \cdot 19 \cdot 18 \cdot 17 = 2441880.$$

Subtracting the arrangements that contain no vowel gives

$$7893600 - 2441880 = 5451720.$$

**Method 2 (by number of vowels).** Split the arrangements by how many of the 5 letters are vowels. For $k$ vowels, choose their positions, choose and order the vowels, then choose and order the consonants:

- $k = 1$: $\binom{5}{1} \cdot (5 \cdot 21 \cdot 20 \cdot 19 \cdot 18) = 5 \cdot 718200 = 3591000$
- $k = 2$: $\binom{5}{2} \cdot (5 \cdot 4 \cdot 21 \cdot 20 \cdot 19) = 10 \cdot 159600 = 1596000$
- $k = 3$: $\binom{5}{3} \cdot (5 \cdot 4 \cdot 3 \cdot 21 \cdot 20) = 10 \cdot 25200 = 252000$
- $k = 4$: $\binom{5}{4} \cdot (5 \cdot 4 \cdot 3 \cdot 2 \cdot 21) = 5 \cdot 2520 = 12600$
- $k = 5$: $\binom{5}{5} \cdot (5 \cdot 4 \cdot 3 \cdot 2 \cdot 1) = 1 \cdot 120 = 120$

The total is

$$3591000 + 1596000 + 252000 + 12600 + 120 = 5451720.$$

Both methods agree: $\boxed{5451720}$ arrangements.
