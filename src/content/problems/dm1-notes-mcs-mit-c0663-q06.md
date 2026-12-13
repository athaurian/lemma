---
id: "dm1-notes-mcs-mit-c0663-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 6
question_label: "15.6"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q06.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) How many of the billion numbers in the integer interval $[1::10^9]$ contain the digit 1? (Hint: How many don't?)

(b) There are 20 books arranged in a row on a shelf. Describe a bijection between ways of choosing 6 of these books so that no two adjacent books are selected, and 15-bit strings with exactly 6 ones.

## Hint

(a) Count the complement by treating numbers below $10^9$ as 9-digit strings with leading zeros, and remember that the interval starts at 1, not 0. (b) If the selected positions are $s_1 < \cdots < s_6$, the gaps force $s_{i+1} \ge s_i + 2$. Compress each gap between selected books by one position.

## Solution

(a) Among $0, 1, \ldots, 999{,}999{,}999$ there are $9^9$ numbers with no digit 1, since each of the nine positions can be any of the other nine digits. Excluding $0$ leaves $9^9 - 1$ numbers in $1, \ldots, 999{,}999{,}999$ with no digit 1, and the remaining number $10^9$ does contain a 1. Hence the numbers in $[1::10^9]$ that contain a digit 1 number
$$10^9 - (9^9 - 1) = 1{,}000{,}000{,}000 - 387{,}420{,}489 + 1 = \boxed{612{,}579{,}512}.$$

(b) Let the selected positions be $s_1 < s_2 < \cdots < s_6$, so $s_{i+1} \ge s_i + 2$. Define
$$t_i = s_i - (i - 1).$$
Then $t_1 < t_2 < \cdots < t_6 \le 20 - 5 = 15$, so the $t_i$ are 6 distinct positions in $[1::15]$. Map the selection to the 15-bit string whose ones are exactly at positions $t_1, \ldots, t_6$.

This map is a bijection: given any 15-bit string with exactly 6 ones at positions $t_1 < \cdots < t_6$, recover $s_i = t_i + (i - 1)$, which satisfies $s_{i+1} - s_i = t_{i+1} - t_i + 1 \ge 2$ and $s_6 \le 20$. The book selections therefore correspond exactly to 15-bit strings with exactly 6 ones, of which there are $\boxed{\binom{15}{6}}$.
