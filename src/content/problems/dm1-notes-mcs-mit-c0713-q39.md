---
id: "dm1-notes-mcs-mit-c0713-q39"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 63
question_label: "Problem 15.63"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q39.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 734 / book p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.63.

We want to count the number of length-$n$ binary strings in which the substring 011 occurs in various places. For example, the length-14 string

$$00100110011101,$$

has 011 in the 4th position and the 8th position. (Note that by convention, a length-$n$ string starts with position zero and ends with position $n-1$.) Assume $n \ge 7$.

(a) Let $r$ be the number of length-$n$ binary strings in which 011 occurs starting at the 4th position. Write a formula for $r$ in terms of $n$.

(b) Let $A_i$ be the set of length-$n$ binary strings in which 011 occurs starting at the $i$th position. ($A_i$ is empty for $i > n-3$.) For any $i \neq j$, the intersection $A_i \cap A_j$ is either empty or of size $s$. Write a formula for $s$ in terms of $n$.

(c) Let $t$ be the number of pairs $(i,j)$ such that $A_i \cap A_j$ is nonempty, where $0 \le i < j$. Write a binomial coefficient for $t$ in terms of $n$.

(d) How many length 9 binary strings are there that contain the substring 011? You should express your answer as an integer or as a simple expression which may include the above constants $r$, $s$ and $t$ for $n = 9$.

Hint: Inclusion-exclusion for $\left|\bigcup_{0}^{8} A_i\right|$.

## Hint

An occurrence at position $i$ fixes three bits. Two occurrences fit together exactly when their starting positions differ by at least 3. For (d) also count the triple intersections, where the only compatible triple for $n=9$ is at positions $0,3,6$.

## Solution

(a) Position 4 fixes bits $4,5,6$ to $0,1,1$. The other $n-3$ bits are free, so $r = \boxed{2^{n-3}}$.

(b) Two occurrences at $i < j$ fix six positions unless they overlap. For $j = i+1$ the position $i+1$ would need to be both 1 and 0, and for $j = i+2$ the position $i+2$ would need to be both 1 and 0, so those intersections are empty. For $j - i \ge 3$ the two blocks are compatible (the overlap case $j = i+3$ gives 011011) and six bits are fixed, so

$$s = \boxed{2^{n-6}}.$$

(c) We count pairs $0 \le i < j \le n-3$ with $j - i \ge 3$. There are $\binom{n-2}{2}$ pairs in total, of which $j-i = 1$ accounts for $n-3$ and $j-i = 2$ for $n-4$. Hence

$$t = \binom{n-2}{2} - (n-3) - (n-4) = \boxed{\binom{n-4}{2}}.$$

(d) For $n = 9$: $r = 2^6 = 64$, $s = 2^3 = 8$, $t = \binom{5}{2} = 10$, and there are 7 sets $A_0, \ldots, A_6$. The only nonempty triple intersection is $A_0 \cap A_3 \cap A_6$, with size 1 (the string 011011011), and there are no larger intersections. By Inclusion-Exclusion the number of strings containing 011 is

$$7r - ts + 1 = 7\cdot 64 - 10\cdot 8 + 1 = \boxed{369}.$$
