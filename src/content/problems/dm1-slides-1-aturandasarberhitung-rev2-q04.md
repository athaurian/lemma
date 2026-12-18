---
id: "dm1-slides-1-aturandasarberhitung-rev2-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 4
question_label: "Contoh (slide 5)"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q04.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example), not a numbered exercise."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Bit string adalah string yang hanya terdiri dari 0 dan 1. Ada berapa banyak cara membuat bit string panjang 2 atau 3?

## Hint

Strings of length 2 and strings of length 3 are disjoint cases, so count each length with the product rule and add the results.

## Solution

Split the problem into two cases that cannot happen at the same time, since a string has either length 2 or length 3.

- For length 2, each of the 2 positions contains $0$ or $1$, giving $n_1 = 2 \cdot 2 = 4$ strings.
- For length 3, each of the 3 positions contains $0$ or $1$, giving $n_2 = 2 \cdot 2 \cdot 2 = 8$ strings.

The two sets of strings are disjoint (no string has both lengths), which means the sum rule applies.

$$n_1 + n_2 = 4 + 8 = \boxed{12}.$$

The 12 strings are $00$, $01$, $10$, $11$ and $000$, $001$, $010$, $011$, $100$, $101$, $110$, $111$.
