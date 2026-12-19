---
id: "dm2-slides-drekuren-1-12-diktat-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 6
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan jumlah barisan angka 0 dan 1 (disingkat dengan barisan saja) panjang $n$ yang tidak mengandung dua angka 0 berturutan?

## Hint

Classify the valid strings by their last digit. A string ending in 0 must end in 10.

## Solution

Let $x_n$ be the number of length-$n$ strings over $\{0,1\}$ with no two consecutive zeros.

Base cases: for $n = 1$ the strings are $0$ and $1$, giving $x_1 = 2$. For $n = 2$ they are $01, 10, 11$ (not $00$), which gives $x_2 = 3$.

For $n \ge 3$, split the valid strings of length $n$ by their last digit:

- ending in 1: removing the final 1 gives an arbitrary valid string of length $n-1$, which gives $x_{n-1}$ strings
- ending in 0: the previous digit must be 1, so the string is a valid string of length $n-2$ followed by $10$, which gives $x_{n-2}$ strings

Since the two cases are disjoint and cover every valid string,

$$x_n = x_{n-1} + x_{n-2} \quad \text{untuk } n \ge 3,$$

with $x_1 = 2$ and $x_2 = 3$. The sequence is $2, 3, 5, 8, 13, 21, \ldots$, the Fibonacci numbers shifted by two places ($x_n = F_{n+2}$).
