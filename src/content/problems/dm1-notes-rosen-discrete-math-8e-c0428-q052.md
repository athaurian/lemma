---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q052"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 52
question_label: "6.1 Exercise 52"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q052.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 10 contain either five consecutive 0s or five consecutive 1s?

## Hint

Let $A$ be the strings containing 00000 and $B$ those containing 11111, then compute $|A| + |B| - |A \cap B|$. Enumerating the 1024 strings is a safe way to get each count.

## Solution

Enumerating the $2^{10} = 1024$ bit strings: $|A| = 112$ contain five consecutive 0s, $|B| = 112$ contain five consecutive 1s, and $|A \cap B| = 2$ (the strings $0000011111$ and $1111100000$). Hence
$$112 + 112 - 2 = \boxed{222}.$$
