---
id: "dm1-slides-1-aturandasarberhitung-rev2-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 5
question_label: "Contoh (slide 7)"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q05.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example), not a numbered exercise."
  - "Slide 7 also recaps the bit string length 2 or 3 example that is already captured as q04, so only the new task was extracted."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Ada berapa banyak cara membuat bit string panjang 3 yang diawali 1 atau diakhiri 0?

## Hint

Apply the sum rule to the two groups and use inclusion-exclusion for the strings that belong to both groups.

## Solution

Let $n_1$ be the number of length-3 bit strings that start with $1$, $n_2$ the number that end with $0$, and $m$ the number that satisfy both conditions.

For $n_1$ the first position is fixed to $1$ and the other two positions are free, which yields $n_1 = 1 \cdot 2 \cdot 2 = 4$ strings (the pattern is $1\_\_$). For $n_2$ the last position is fixed to $0$, which yields $n_2 = 2 \cdot 2 \cdot 1 = 4$ strings ($\_\_0$).

The two groups overlap. A string in both has the form $1\_0$, and the middle digit can be chosen in $2$ ways, producing $m = 1 \cdot 2 \cdot 1 = 2$ strings, namely $100$ and $110$. Adding $n_1 + n_2$ counts these two strings twice, so the subtraction rule yields

$$n_1 + n_2 - m = 4 + 4 - 2 = \boxed{6}.$$

The six strings are $100$, $101$, $110$, $111$, $000$ and $010$.
