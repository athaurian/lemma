---
id: "dm1-notes-mcs-mit-c0713-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 40
question_label: "Problem 15.40"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q16.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 722 / book p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.40.

(a) Prove that every positive integer divides a number such as 70, 700, 7770, 77000, whose decimal representation consists of one or more 7's followed by one or more 0's.

Hint: 7, 77, 777, 7777, ...

(b) Conclude that if a positive number is not divisible by 2 or 5, then it divides a number whose decimal representation is all 7's.

## Hint

For (a) apply the pigeonhole principle to the remainders of $70, 770, 7770, \ldots$ modulo $m$. For (b) use that a number not divisible by 2 or 5 is coprime to powers of 10.

## Solution

(a) Let $m$ be a positive integer. Consider the $m+1$ numbers

$$70,\ 770,\ 7770,\ \ldots,\ \underbrace{77\cdots 7}_{m+1}0,$$

that is, numbers of the form $R_a\cdot 10$ where $R_a$ is a string of $a$ sevens. Their remainders modulo $m$ take at most $m$ values, so by the pigeonhole principle two of them, say for $a>b$, have the same remainder. Their difference

$$R_a\cdot 10 - R_b\cdot 10 = (R_a-R_b)\cdot 10 = R_{a-b}\cdot 10^{b+1}$$

is a positive multiple of $m$. It consists of $a-b \ge 1$ sevens followed by $b+1 \ge 1$ zeros.

(b) Let $m$ be positive and not divisible by 2 or 5. Then $\gcd(m,10)=1$. By (a), $m$ divides $R_k\cdot 10^t$ for some $k,t\ge 1$. Since $10^t$ is invertible modulo $m$, $m$ divides $R_k$, a number consisting of $k$ sevens.
