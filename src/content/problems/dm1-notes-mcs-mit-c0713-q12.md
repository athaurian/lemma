---
id: "dm1-notes-mcs-mit-c0713-q12"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 36
question_label: "Problem 15.36"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q12.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 720 / book p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.36.

(a) How many solutions over the positive integers are there to the inequality:

$$x_1 + x_2 + \cdots + x_{10} \le 100$$

(b) In how many ways can Mr. and Mrs. Grumperson distribute 13 identical pieces of coal to their three children for Christmas so that each child gets at least one piece?

## Hint

For (a), add a slack variable and convert to nonnegative variables, or sum the stars-and-bars counts over all values of the sum. For (b) give each child one piece first, then distribute the rest.

## Solution

(a) For each value $s = 10, 11, \ldots, 100$ of the sum, the number of positive solutions of $x_1+\cdots+x_{10} = s$ is $\binom{s-1}{9}$. Summing and applying the hockey-stick identity,

$$\sum_{s=10}^{100}\binom{s-1}{9} = \binom{100}{10} = \boxed{17{,}310{,}309{,}456{,}440}.$$

Equivalently, add a slack variable $x_{11}\ge 0$ with $x_1+\cdots+x_{10}+x_{11} = 100$, substitute $y_i = x_i-1$ for $i\le 10$ and $y_{11}=x_{11}$, and count nonnegative solutions of $y_1+\cdots+y_{11} = 90$, which is $\binom{90+10}{10} = \binom{100}{10}$.

(b) Give each child one piece first. The remaining 10 identical pieces are distributed freely among 3 children, which by stars and bars can be done in

$$\binom{10+3-1}{3-1} = \binom{12}{2} = \boxed{66}$$

ways.
