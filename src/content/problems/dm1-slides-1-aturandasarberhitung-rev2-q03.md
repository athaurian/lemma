---
id: "dm1-slides-1-aturandasarberhitung-rev2-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 3
question_label: "Contoh (slide 4)"
points: null
language: "id"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q03.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example), not a numbered exercise."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Ada berapa cara memilih 2 orang dari 4 mahasiswa: Ani, Beni, Cani, Deni, jika urutan tidak diperhatikan?

## Hint

Count ordered pairs first, then use the division rule to remove the overcount caused by order.

## Solution

First count the choices as if order mattered. The first student can be chosen in $4$ ways and the second in $3$ ways, giving

$$4 \cdot 3 = 12$$

ordered pairs. Each unordered pair appears twice in this list, as $(\text{Ani}, \text{Beni})$ and as $(\text{Beni}, \text{Ani})$, because $2$ people can be ordered in $2! = 2$ ways.

By the division rule the number of unordered choices is

$$\frac{12}{2} = 6.$$

Equivalently, this is the binomial coefficient

$$\binom{4}{2} = \frac{4!}{2!\,2!} = \boxed{6}.$$

The six pairs are Ani & Beni, Ani & Cani, Ani & Deni, Beni & Cani, Beni & Deni, Cani & Deni.
