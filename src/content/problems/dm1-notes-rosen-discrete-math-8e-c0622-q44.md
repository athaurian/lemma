---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q44"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q44.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

44. List the 16 different relations on the set $\{0, 1\}$.

## Hint

A relation on $\{0, 1\}$ is a subset of the four pairs $(0, 0), (0, 1), (1, 0), (1, 1)$, so list the subsets of this 4-element set, for example by size.

## Solution

There are $2^4 = 16$ subsets of $\{0, 1\} \times \{0, 1\}$. Numbering them for use in Exercise 46:

| Size | Relations |
| --- | --- |
| 0 | $R_1 = \emptyset$ |
| 1 | $R_2 = \{(0, 0)\}$, $R_3 = \{(0, 1)\}$, $R_4 = \{(1, 0)\}$, $R_5 = \{(1, 1)\}$ |
| 2 | $R_6 = \{(0, 0), (0, 1)\}$, $R_7 = \{(0, 0), (1, 0)\}$, $R_8 = \{(0, 0), (1, 1)\}$, $R_9 = \{(0, 1), (1, 0)\}$, $R_{10} = \{(0, 1), (1, 1)\}$, $R_{11} = \{(1, 0), (1, 1)\}$ |
| 3 | $R_{12} = \{(0, 0), (0, 1), (1, 0)\}$, $R_{13} = \{(0, 0), (0, 1), (1, 1)\}$, $R_{14} = \{(0, 0), (1, 0), (1, 1)\}$, $R_{15} = \{(0, 1), (1, 0), (1, 1)\}$ |
| 4 | $R_{16} = \{(0, 0), (0, 1), (1, 0), (1, 1)\}$ |

The count per size is $\binom{4}{k}$: $1, 4, 6, 4, 1$.
