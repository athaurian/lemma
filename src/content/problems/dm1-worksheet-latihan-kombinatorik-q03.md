---
id: "dm1-worksheet-latihan-kombinatorik-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 3
question_label: "3a-b"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q03.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Parts a and b are read as 5-element subsets whose elements are all odd (a) or all non-prime (b). The alternative reading, exactly five odd or non-prime elements with the other elements free, would give $\\binom{10}{5}2^{10}$ and $\\binom{12}{5}2^{8}$."
---

## Problem

Terdapat himpunan bilangan bulat $\{1,2,3,\ldots,20\}$. Tentukan banyaknya cara untuk membentuk himpunan bagian yang:

a. Terdiri atas tepat lima bilangan ganjil.

b. Terdiri atas tepat lima bilangan tanpa bilangan prima.

## Hint

Count how many elements of the set are odd and how many are not prime, then choose five of the relevant kind.

## Solution

**Part a.** In $\{1,2,\ldots,20\}$ there are 10 odd numbers. A subset that consists of exactly five odd numbers is determined by choosing 5 of these 10 numbers,

$$\binom{10}{5} = \boxed{252}.$$

**Part b.** The primes in $\{1,2,\ldots,20\}$ are $2,3,5,7,11,13,17,19$, so there are $20 - 8 = 12$ numbers that are not prime, counting 1 as non-prime. Choosing five of them gives

$$\binom{12}{5} = \boxed{792}.$$
