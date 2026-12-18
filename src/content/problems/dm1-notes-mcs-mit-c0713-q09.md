---
id: "dm1-notes-mcs-mit-c0713-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 33
question_label: "Problem 15.33"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q09.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 718 / book p. 710)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.33.

There is a robot that steps between integer positions in 3-dimensional space. Each step of the robot increments one coordinate and leaves the other two unchanged.

(a) How many paths can the robot follow going from the origin $(0,0,0)$ to $(3,4,5)$?

(b) How many paths can the robot follow going from the origin $(i,j,k)$ to $(m,n,p)$?

## Hint

A path is a sequence of coordinate increments with fixed totals. Count the orderings of the increments as a multinomial coefficient.

## Solution

(a) A path from $(0,0,0)$ to $(3,4,5)$ has $3+4+5=12$ steps, of which 3 increment $x$, 4 increment $y$ and 5 increment $z$. The number of orderings is the multinomial coefficient

$$\binom{12}{3,4,5} = \frac{12!}{3!\,4!\,5!} = \boxed{27{,}720}.$$

(b) From $(i,j,k)$ to $(m,n,p)$ the robot needs $m-i$ steps in $x$, $n-j$ in $y$ and $p-k$ in $z$, assuming $m\ge i$, $n\ge j$ and $p\ge k$. Otherwise there are no paths. With $N = (m-i)+(n-j)+(p-k)$ total steps the number of paths is

$$\binom{N}{m-i,\ n-j,\ p-k} = \boxed{\frac{N!}{(m-i)!\,(n-j)!\,(p-k)!}}.$$
