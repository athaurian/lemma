---
id: "dm1-notes-mcs-mit-c0713-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 48
question_label: "Problem 15.48"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 723-724 / book pp. 715-716)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.48.

(a) Let $R$ be an $82 \times 4$ rectangular matrix each of whose entries are colored red, white or blue. Explain why at least two of the 82 rows in $R$ must have identical color patterns.

(b) Conclude that $R$ contains four points with the same color that form the corners of a rectangle.

(c) Now show that the conclusion from part (b) holds even when $R$ has only 19 rows.

Hint: How many ways are there to pick two positions in a row of length four and color them the same?

## Hint

Count row patterns for (a). For (b) find a repeated color inside a row. For (c) count the possible (pair of columns, color) combinations.

## Solution

(a) A row of length 4 over 3 colors has $3^4 = 81$ possible color patterns. With 82 rows, two rows have the same pattern by the pigeonhole principle.

(b) Take two identical rows. In a row of length 4 colored with 3 colors, two entries have the same color (pigeonhole: 4 entries, 3 colors). In the two identical rows, those two columns are the same color in both rows, so the four corresponding points form a rectangle whose corners all have that color.

(c) In every row of length 4 with 3 colors some pair of positions has equal colors, so each row determines at least one combination (column pair, color). There are $\binom{4}{2} = 6$ column pairs and 3 colors, hence only 18 possible combinations. With 19 rows two rows determine the same combination, and those two rows together with the two columns give four same-colored corners of a rectangle.
