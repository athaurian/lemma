---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q160"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 33
question_label: "6.3 Exercise 33"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q160.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

The English alphabet contains 21 consonants and five vowels. How many strings of six lowercase letters of the English alphabet contain

a) exactly one vowel?

b) exactly two vowels?

c) at least one vowel?

d) at least two vowels?

## Hint

Choose the vowel positions, then fill them from 5 vowels and the rest from 21 consonants. For the "at least" parts use complements.

## Solution

a) $\binom{6}{1} \cdot 5 \cdot 21^5 = 6 \cdot 5 \cdot 4{,}084{,}101 = \boxed{122{,}523{,}030}$

b) $\binom{6}{2} \cdot 5^2 \cdot 21^4 = 15 \cdot 25 \cdot 194{,}481 = \boxed{72{,}930{,}375}$

c) $26^6 - 21^6 = 308{,}915{,}776 - 85{,}766{,}121 = \boxed{223{,}149{,}655}$

d) (at least one) minus (exactly one): $223{,}149{,}655 - 122{,}523{,}030 = \boxed{100{,}626{,}625}$
