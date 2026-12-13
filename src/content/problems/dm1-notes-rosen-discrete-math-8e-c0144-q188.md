---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q188"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q188.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: example
    label: Example 30
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 181
    excerpt: 'EXAMPLE 30 In asynchronous transfer mode (ATM) (a communications protocol used on backbone networks), data are organized into cells of 53 bytes. How many ATM cells can be transmitted in 1 minute over a connection that transmits data at the rate of 500 kilobits per second? Solution: In 1 minute, this connection can transmit 500,000 ⋅ 60 = 30,000,000 bits. Each ATM cell is 53 bytes long, which means that it is 53 ⋅ 8 = 424 bits long. To determine the number of cells that can be transmitted in 1 minute, we determine the largest integer not exceeding the quotient when 30,000,000 is divided by 424.'

---

## Problem

62. How many ATM cells (described in Example 30) can be transmitted in 10 seconds over a link operating at the following rates?

a) 128 kilobits per second (1 kilobit = 1000 bits)

b) 300 kilobits per second

c) 1 megabit per second (1 megabit = 1,000,000 bits)

## Hint

An ATM cell is 53 bytes $= 424$ bits (Example 30). In 10 seconds the link carries $10 \times$ rate bits; the number of whole cells is the floor of that divided by 424.

## Solution

Each ATM cell is $53 \cdot 8 = 424$ bits, and in 10 seconds the link transmits $10 \times$ rate bits.

a) $10 \cdot 128{,}000 = 1{,}280{,}000$ bits: $\lfloor 1{,}280{,}000/424 \rfloor = \boxed{3018}$ cells.

b) $10 \cdot 300{,}000 = 3{,}000{,}000$ bits: $\lfloor 3{,}000{,}000/424 \rfloor = \boxed{7075}$ cells.

c) $10 \cdot 1{,}000{,}000 = 10{,}000{,}000$ bits: $\lfloor 10{,}000{,}000/424 \rfloor = \boxed{23584}$ cells.
