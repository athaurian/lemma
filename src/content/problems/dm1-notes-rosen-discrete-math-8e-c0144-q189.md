---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q189"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 63
question_label: "63"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q189.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

63. Data are transmitted over a particular Ethernet network in blocks of 1500 octets (blocks of 8 bits). How many blocks are required to transmit the following amounts of data over this Ethernet network? (Note that a byte is a synonym for an octet, a kilobyte is 1000 bytes, and a megabyte is 1,000,000 bytes.)

a) 150 kilobytes of data

b) 384 kilobytes of data

c) 1.544 megabytes of data

d) 45.3 megabytes of data

## Hint

Convert each amount to bytes (1 KB = 1000 bytes, 1 MB = 1,000,000 bytes) and divide by 1500, rounding up.

## Solution

Each block holds 1500 bytes, so the number of blocks is $\lceil \text{bytes}/1500 \rceil$.

a) $150{,}000/1500 = \boxed{100}$ blocks.

b) $384{,}000/1500 = \boxed{256}$ blocks.

c) $1{,}544{,}000/1500 = 1029.33\ldots$, so $\boxed{1030}$ blocks.

d) $45{,}300{,}000/1500 = \boxed{30200}$ blocks.
