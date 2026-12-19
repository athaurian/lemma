---
id: dm1-notes-rosen-discrete-math-8e-c0661-q69
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 69
question_label: Exercise 69
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
proposed_topics:
- bell-numbers
- equivalence-relations
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q69.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 673 / book p. 650)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0661-q68
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q231
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q231
---

## Problem

Use Exercise 68 to find the number of different equivalence relations on a set with $n$ elements, where $n$ is a positive integer not exceeding 10.

## Hint

Compute $p(n)$ bottom-up with the recurrence $p(n) = \sum_{j=0}^{n-1} C(n - 1, j)p(n - j - 1)$ starting from $p(0) = 1$.

## Solution

Starting from $p(0) = 1$ and applying the recurrence from Exercise 68:

| $n$ | $p(n)$ |
| --- | --- |
| 1 | 1 |
| 2 | 2 |
| 3 | 5 |
| 4 | 15 |
| 5 | 52 |
| 6 | 203 |
| 7 | 877 |
| 8 | 4140 |
| 9 | 21147 |
| 10 | 115975 |

For example, $p(3) = C(2,0)p(2) + C(2,1)p(1) + C(2,2)p(0) = 2 + 2 + 1 = 5$, matching the five partitions listed in Exercise 61.
