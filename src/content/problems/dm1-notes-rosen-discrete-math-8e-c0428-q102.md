---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q102"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 24
question_label: "6.2 Exercise 24"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
  - "barisan-dan-deret"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if there are 101 people of different heights standing in a line, it is possible to find 11 people in the order they are standing in the line with heights that are either increasing or decreasing.

## Hint

For each person record the pair (length of the longest increasing subsequence ending there, length of the longest decreasing subsequence ending there). Show all pairs are distinct and use that there are only $10 \cdot 10$ pairs below 11.

## Solution

Let the heights be $h_1, \ldots, h_{101}$ and define $i_k$ ($d_k$) as the length of the longest increasing (decreasing) subsequence ending at position $k$. For $j < k$ the pair $(i_j, d_j)$ differs from $(i_k, d_k)$: if $h_j < h_k$ then $i_k \ge i_j + 1$, otherwise $d_k \ge d_j + 1$.

If no increasing or decreasing subsequence of length 11 existed, every pair $(i_k, d_k)$ would lie in $\{1, \ldots, 10\}^2$, which has only $100$ elements. Since the $101$ pairs are distinct, this is impossible by the pigeonhole principle. Hence some subsequence of 11 people (in line order) is monotone.
