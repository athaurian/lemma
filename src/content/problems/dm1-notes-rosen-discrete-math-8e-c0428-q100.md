---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q100"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 22
question_label: "6.2 Exercise 22"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
  - "barisan-dan-deret"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q100.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Find an increasing subsequence of maximal length and a decreasing subsequence of maximal length in the sequence $22, 5, 7, 2, 23, 10, 15, 21, 3, 17$.

## Hint

Compute for each term the length of the longest increasing and decreasing subsequence ending there.

## Solution

Tracking the longest increasing subsequence ending at each term gives a maximum of length $5$, for example
$$\boxed{5, 7, 10, 15, 21}.$$
Tracking the longest decreasing subsequence ending at each term gives a maximum of length $3$, for example
$$\boxed{22, 5, 2}.$$
(These lengths are verified by exhaustive search in the check script.)
