---
id: "dm1-notes-mcs-mit-c0663-q12"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 12
question_label: "15.12"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q12.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Eight students, Anna, Brian, Caine, $\ldots$, are to be seated around a circular table in a circular room. Two seatings are regarded as defining the same arrangement if each student has the same student on his or her right in both seatings: it does not matter which way they face. We'll be interested in counting how many arrangements there are of these 8 students, given some restrictions.

(a) As a start, how many different arrangements of these 8 students around the table are there without any restrictions?

(b) How many arrangements of these 8 students are there with Anna sitting next to Brian?

(c) How many arrangements are there with if Brian sitting next to both Anna AND Caine?

(d) How many arrangements are there with Brian sitting next to Anna OR Caine?

## Hint

Circular arrangements are counted up to rotation. For adjacency constraints, glue the constrained students into a block, count circular orders of the blocks, then multiply by the internal orders of each block.

## Solution

(a) Arrange the 8 students in a circle. Each arrangement is counted 8 times by the $8!$ linear orders (one for each rotation), so there are $8!/8 = 7! = \boxed{5040}$ arrangements.

(b) Glue Anna and Brian into one block. The block plus the other 6 students gives 7 items around the circle, which have $6!$ circular orders, and the block has 2 internal orders. So there are $2 \cdot 6! = \boxed{1440}$ arrangements.

(c) Glue Anna, Brian and Caine into a block with Brian between the other two. The block has 2 internal orders ($A B C$ or $C B A$), and the block plus the other 5 students gives 6 items with $5!$ circular orders. So there are $2 \cdot 5! = \boxed{240}$ arrangements.

(d) By Inclusion-Exclusion applied to the two events in (b) and (c),
$$1440 + 1440 - 240 = \boxed{2640}$$
arrangements have Brian next to Anna or next to Caine.
