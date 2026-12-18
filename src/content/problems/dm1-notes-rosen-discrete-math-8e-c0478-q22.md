---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q22.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Starred exercise in the source."
---

## Problem

In how many ways can an airplane pilot be scheduled for five days of flying in October if he cannot work on consecutive days?

## Hint

October has 31 days. Choose 5 nonconsecutive days, which is equivalent to placing them into the gaps between the 26 other days.

## Solution

October has 31 days, of which 5 are flying days and 26 are not. The 26 non-flying days create 27 gaps (before the first, between consecutive non-flying days, and after the last). To keep flying days nonconsecutive, choose 5 distinct gaps:

$$\binom{31 - 5 + 1}{5} = \binom{27}{5} = \boxed{80730}.$$
