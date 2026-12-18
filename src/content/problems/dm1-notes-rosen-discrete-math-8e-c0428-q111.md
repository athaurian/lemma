---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q111"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 33
question_label: "6.2 Exercise 33"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q111.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Show that there are at least six people in California (population: 39 million) with the same three initials who were born on the same day of the year (but not necessarily in the same year). Assume that everyone has three initials.

## Hint

The boxes are triples of initials together with a birthday. Compare 39 million with 5 times the number of boxes.

## Solution

There are $26^3 = 17{,}576$ triples of initials and $366$ possible birthdays, hence $17{,}576 \cdot 366 = 6{,}432{,}816$ boxes. Since $5 \cdot 6{,}432{,}816 = 32{,}164{,}080 < 39{,}000{,}000$, some box contains at least six people. (The generalized pigeonhole principle actually gives $\lceil 39{,}000{,}000/6{,}432{,}816 \rceil = 7$.)
