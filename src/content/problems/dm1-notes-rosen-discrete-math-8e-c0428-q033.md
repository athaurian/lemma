---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q033"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 33
question_label: "6.1 Exercise 33"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q033.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of eight English letters are there

a) that contain no vowels, if letters can be repeated?

b) that contain no vowels, if letters cannot be repeated?

c) that start with a vowel, if letters can be repeated?

d) that start with a vowel, if letters cannot be repeated?

e) that contain at least one vowel, if letters can be repeated?

f) that contain exactly one vowel, if letters can be repeated?

g) that start with X and contain at least one vowel, if letters can be repeated?

h) that start and end with X and contain at least one vowel, if letters can be repeated?

## Hint

There are 5 vowels and 21 consonants. Use complements for "at least one vowel" and fix positions where the string is constrained.

## Solution

a) $21^8 = \boxed{37{,}822{,}859{,}361}$.

b) $P(21, 8) = 21 \cdot 20 \cdots 14 = \boxed{8{,}204{,}716{,}800}$.

c) $5 \cdot 26^7 = \boxed{40{,}159{,}050{,}880}$.

d) $5 \cdot P(25, 7) = \boxed{12{,}113{,}640{,}000}$.

e) $26^8 - 21^8 = \boxed{171{,}004{,}205{,}215}$.

f) Choose the vowel's position (8), the vowel (5), and consonants for the rest: $8 \cdot 5 \cdot 21^7 = \boxed{72{,}043{,}541{,}640}$.

g) $26^7 - 21^7 = \boxed{6{,}230{,}721{,}635}$.

h) $26^6 - 21^6 = \boxed{223{,}149{,}655}$.
