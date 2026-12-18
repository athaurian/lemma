---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q114"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 36
question_label: "6.2 Exercise 36"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q114.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Assuming that no one has more than 1,000,000 hairs on their head and that the population of New York City was 8,537,673 in 2016, show there had to be at least nine people in New York City in 2016 with the same number of hairs on their heads.

## Hint

Hair counts run from 0 to 1,000,000, giving 1,000,001 boxes. Apply the generalized pigeonhole principle.

## Solution

There are $1{,}000{,}001$ possible hair counts ($0$ through $1{,}000{,}000$). Since
$$\left\lceil \frac{8{,}537{,}673}{1{,}000{,}001} \right\rceil = 9,$$
some hair count was shared by at least nine people.
