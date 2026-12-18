---
id: "dm1-slides-1-aturandasarberhitung-rev2-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 1
question_label: "Contoh (slide 2)"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q01.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 3)"
rubric_files: []
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example), not a numbered exercise."
  - "Academic year and term are not printed on the slides, so both are Unknown."
  - "The tree diagram was redrawn in TikZ from the slide figure, which shows T1 (2 drinks) branching into T2 (3 foods) with the six combined choices as leaves."
---

## Problem

Sebuah warung makanan menjual 2 macam minuman (teh, kopi) dan 3 macam makanan (roti, pisang goreng, lontong). Ada berapa cara memilih satu minuman dan satu makanan?

## Hint

Split the choice into two independent tasks, picking a drink and picking a food, and apply the product rule.

## Solution

Choosing one drink and one food is a procedure made of two consecutive tasks:

- $T_1$ picks a drink, with $n_1 = 2$ ways (teh, kopi).
- $T_2$ picks a food, with $n_2 = 3$ ways (roti, pisang goreng, lontong).

The product rule multiplies the counts:

$$n_1 \cdot n_2 = 2 \cdot 3 = \boxed{6}.$$

![Tree diagram of the warung choices: T1 branches into teh and kopi, T2 branches into roti, pisang goreng and lontong, giving six leaves](/diagrams/dm1-slides-1-aturandasarberhitung-rev2-q01-fig1.svg)

The six choices are Teh & Roti, Teh & Pisang Goreng, Teh & Lontong, Kopi & Roti, Kopi & Pisang Goreng and Kopi & Lontong.
