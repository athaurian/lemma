---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q66"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 66
question_label: "5.4 #48 (∗)"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q66.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

∗48. What is the least number of comparisons needed to merge any two lists in increasing order into one list in increasing order when the number of elements in the two lists are

a) 1, 4?  b) 2, 4?  c) 3, 4?  d) 4, 4?

## Hint

There are $\binom{m+n}{m}$ possible interleavings of two sorted lists, so at least $\lceil \log_2 \binom{m+n}{m} \rceil$ comparisons are needed in the worst case. For small cases decide whether that bound is attainable.

## Solution

a) **1, 4: 3 comparisons.** Inserting one element into a sorted list of four means locating it among five possible positions, which binary search does with $\lceil \log_2 5 \rceil = 3$ comparisons. Two comparisons have only $2^2 = 4$ possible outcomes, fewer than the five positions, so 3 is optimal.

b) **2, 4: 5 comparisons.** There are $\binom{6}{2} = 15$ interleavings, so at least $\lceil \log_2 15 \rceil = 4$ comparisons are needed. Four cannot suffice. No first comparison splits the 15 interleavings better than 9 versus 6 (the best is $a_1$ vs $b_2$ or $a_2$ vs $b_3$), and 9 possibilities need at least $\lceil \log_2 9 \rceil = 4$ further comparisons, for 5 in total. Standard merging uses $m+n-1 = 5$, so 5 is optimal.

c) **3, 4: 6 comparisons.** There are $\binom{7}{3} = 35$ interleavings, so at least $\lceil \log_2 35 \rceil = 6$ comparisons are needed, and standard merging uses $m+n-1 = 6$.

d) **4, 4: 7 comparisons.** There are $\binom{8}{4} = 70$ interleavings, so at least $\lceil \log_2 70 \rceil = 7$ comparisons are needed, and standard merging uses $m+n-1 = 7$.
