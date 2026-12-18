---
id: "dm1-slides-1-aturandasarberhitung-rev2-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 6
question_label: "Contoh (slide 11)"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q06.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 12)"
rubric_files: []
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example) under the heading '5. Diagram Pohon', and prints only the final answer, '8 string'."
  - "The tree diagram was redrawn in TikZ from the slide figure: edges are labelled 0 or 1 and a branch is pruned as soon as two consecutive 1s appear."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Ada berapa banyak string biner dengan panjang 4 yang tidak memuat dua digit 1 secara berurutan?

## Hint

Extend the string digit by digit with a tree, pruning a branch whenever a second consecutive 1 appears, or count by the last digit with a Fibonacci-style recurrence.

## Solution

Build the strings digit by digit. After a 1 the next digit must be 0, while after a 0 either digit is allowed.

![Decision tree for binary strings of length 4 with no two consecutive 1s, ending in the eight valid strings](/diagrams/dm1-slides-1-aturandasarberhitung-rev2-q06-fig1.svg)

Reading the leaves of the tree gives the 8 strings

$$0000,\ 0001,\ 0010,\ 0100,\ 0101,\ 1000,\ 1001,\ 1010.$$

The same count follows from a recurrence. Let $f_n$ be the number of valid length-$n$ strings. A valid string of length $n$ either ends in 0, and then any valid length-$(n-1)$ string can precede it, or ends in 1, and then it ends in 01 with any valid length-$(n-2)$ string in front. Hence

$$f_n = f_{n-1} + f_{n-2}, \qquad f_1 = 2, \quad f_2 = 3,$$

so $f_3 = 5$ and $f_4 = \boxed{8}$. The answer is 8 strings.
