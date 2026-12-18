---
id: "dm1-slides-1-aturandasarberhitung-rev2-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 2
question_label: "Contoh (slide 3)"
points: null
language: "id"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q02.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide labels this as 'Contoh' (worked example), not a numbered exercise."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Ada berapa cara membuat password yang terdiri dari 5 karakter dimana karakter 1-2 adalah alfabet dan karakter 3-5 adalah angka?

## Hint

Each of the five character positions is chosen independently, so multiply the number of options available at each position.

## Solution

Model the password as a procedure with five consecutive tasks, one per character position.

- Positions 1 and 2 are alphabet letters, so each has $26$ options.
- Positions 3, 4 and 5 are digits, so each has $10$ options.

By the product rule the number of passwords is

$$26 \cdot 26 \cdot 10 \cdot 10 \cdot 10 = 26^2 \cdot 10^3 = 676 \cdot 1000 = 676000.$$

So there are $\boxed{676000}$ different passwords.
