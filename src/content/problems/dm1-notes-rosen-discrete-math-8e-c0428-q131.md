---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q131"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 4
question_label: "6.3 Exercise 4"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q131.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S = \{1, 2, 3, 4, 5\}$.

a) List all the 3-permutations of $S$.

b) List all the 3-combinations of $S$.

## Hint

There are $P(5,3) = 60$ 3-permutations and $C(5,3) = 10$ 3-combinations.

## Solution

a) The 60 3-permutations, grouped by first element:
$$
\begin{aligned}
&123,124,125,132,134,135,142,143,145,152,153,154,\\
&213,214,215,231,234,235,241,243,245,251,253,254,\\
&312,314,315,321,324,325,341,342,345,351,352,354,\\
&412,413,415,421,423,425,431,432,435,451,452,453,\\
&512,513,514,521,523,524,531,532,534,541,542,543.
\end{aligned}
$$
b) The 10 3-combinations:
$$
\boxed{\{1,2,3\},\{1,2,4\},\{1,2,5\},\{1,3,4\},\{1,3,5\},\{1,4,5\},\{2,3,4\},\{2,3,5\},\{2,4,5\},\{3,4,5\}}.
$$
