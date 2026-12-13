---
id: "dm1-notes-mcs-mit-c0663-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 14
question_label: "15.14"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose $n$ books are lined up on a shelf. The number of selections of $m$ of the books so that selected books are separated by at least three unselected books is the same as the number of all length $k$ binary strings with exactly $m$ ones.

(a) What is the value of $k$?

(b) Describe a bijection between between the set of all length $k$ binary strings with exactly $m$ ones and such book selections.

## Hint

If the selected positions are $s_1 < \cdots < s_m$, the condition is $s_{i+1} - s_i \ge 4$. Compress each of the $m-1$ required gaps by three positions.

## Solution

(a) A selection is a set $s_1 < s_2 < \cdots < s_m$ with $s_{i+1} - s_i \ge 4$. Setting
$$t_i = s_i - 3(i - 1)$$
gives $t_1 < t_2 < \cdots < t_m$ with $t_m = s_m - 3(m-1) \le n - 3(m-1)$, so $t$ is an $m$-element subset of $[1::n - 3(m-1)]$. The number of length $k$ binary strings with exactly $m$ ones is $\binom{k}{m}$, so we need
$$k = n - 3(m - 1) = \boxed{n - 3m + 3}.$$

(b) Map a selection $s_1 < \cdots < s_m$ to the length-$k$ string with ones at positions $t_i = s_i - 3(i-1)$, where $k = n - 3(m-1)$. This is a bijection onto the $m$-subsets of $[1::k]$, which are exactly the length-$k$ strings with $m$ ones. The inverse map is $s_i = t_i + 3(i-1)$, and it satisfies $s_{i+1} - s_i = t_{i+1} - t_i + 3 \ge 4$ and $s_m \le k + 3(m-1) = n$.
