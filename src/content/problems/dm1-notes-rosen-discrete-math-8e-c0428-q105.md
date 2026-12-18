---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q105"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 27
question_label: "6.2 Exercise 27"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
  - "barisan-dan-deret"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Describe an algorithm in pseudocode for producing the largest increasing or decreasing subsequence of a sequence of distinct integers.

## Hint

Use dynamic programming: for each position store the length of the best monotone subsequence ending there and its predecessor.

## Solution

The following computes a longest increasing subsequence; a longest decreasing subsequence is obtained by replacing $<$ with $>$.

```text
procedure longest_increasing(a1, ..., an: distinct integers)
  for k := 1 to n
    len[k] := 1
    prev[k] := 0
    for j := 1 to k - 1
      if aj < ak and len[j] + 1 > len[k]
        len[k] := len[j] + 1
        prev[k] := j
  k := index maximizing len[k]   # length of a longest increasing subsequence
  subsequence := empty list
  while k != 0
    prepend ak to subsequence
    k := prev[k]
  return subsequence
```

Each position is compared with all earlier ones, so the algorithm runs in $O(n^2)$ time and returns a longest increasing subsequence. Running it on the reversed comparison returns a longest decreasing one, and whichever is longer is a longest monotone subsequence.
