---
id: "dm1-notes-mcs-mit-c0663-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 19
question_label: "15.19"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q19.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) There are 30 books arranged in a row on a shelf. In how many ways can eight of these books be selected so that there are at least two unselected books between any two selected books?

(b) How many nonnegative integer solutions are there for the following equality?
$$x_1 + x_2 + \cdots + x_m = k. \qquad (15.10)$$

(c) How many nonnegative integer solutions are there for the following inequality?
$$x_1 + x_2 + \cdots + x_m \le k. \qquad (15.11)$$

(d) How many length $m$ weakly increasing sequences of nonnegative integers $\le k$ are there?

## Hint

(a) Compress each of the 7 mandatory gaps between selected books by two positions, as in Problem 15.14. (b) Stars and bars. (c) Add a slack variable. (d) Use successive differences, as in Problem 15.7.

## Solution

(a) The selected positions satisfy $s_{i+1} - s_i \ge 3$. With $t_i = s_i - 2(i-1)$ we get an 8-element subset of $[1::30 - 14] = [1::16]$, so the number is
$$\binom{16}{8} = \boxed{12{,}870}.$$

(b) Distribute $k$ identical units among $m$ variables, equivalently arrange $k$ stars and $m-1$ bars:
$$\binom{k + m - 1}{m - 1} = \boxed{\binom{k + m - 1}{k}}.$$

(c) Introduce a slack variable $x_{m+1} \ge 0$ with $x_1 + \cdots + x_m + x_{m+1} = k$. By (b) with $m+1$ variables, the number is
$$\boxed{\binom{k + m}{m}}.$$

(d) A weakly increasing sequence $0 \le y_1 \le \cdots \le y_m \le k$ corresponds bijectively to the solutions in (c) via $x_i = y_i - y_{i-1}$ (with $y_0 = 0$), whose inverse is $y_i = x_1 + \cdots + x_i$. Hence the number is again
$$\boxed{\binom{k + m}{m}}.$$
