---
id: "dm1-notes-mcs-mit-c0713-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 41
question_label: "Problem 15.41"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 722 / book p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.41.

The aim of this problem is to prove that there exist a natural number $n$ such that $3^n$ has at least 2013 consecutive zeros in its decimal expansion.

(a) Prove that there exist a nonnegative integer $n$ such that

$$3^n \equiv 1 \pmod{10^{2014}}.$$

Hint: Use pigeonhole principle or Euler's theorem.

(b) Conclude that there exist a natural number $n$ such that $3^n$ has at least 2013 consecutive zeros.

## Hint

In (a) either use Euler's theorem with $\gcd(3,10)=1$ and $\varphi(10^{2014}) = 4\cdot 10^{2013}$, or find two powers with the same remainder and cancel a common factor. In (b) write $3^n = 1 + k\cdot 10^{2014}$ and read off the last 2014 digits.

## Solution

(a) Since $\gcd(3,10) = 1$, Euler's theorem gives $3^{\varphi(10^{2014})} \equiv 1 \pmod{10^{2014}}$, and $\varphi(10^{2014}) = 10^{2014}-10^{2013} = 9\cdot 10^{2013}$ is positive. Alternatively, the $10^{2014}+1$ powers $3^0, 3^1, \ldots, 3^{10^{2014}}$ have at most $10^{2014}$ remainders modulo $10^{2014}$, so two of them coincide, say $3^i \equiv 3^j$ with $i>j$. Since $3$ is invertible modulo $10^{2014}$, cancelling $3^j$ gives $3^{i-j} \equiv 1 \pmod{10^{2014}}$, with $i-j \ge 1$.

(b) Take $n$ from (a) and write $3^n = 1 + k\cdot 10^{2014}$ for a positive integer $k$. The last 2014 digits of $3^n$ are those of $1 + k\cdot 10^{2014}$, namely 2013 zeros followed by a final 1. Hence $3^n$ has at least 2013 consecutive zeros in its decimal expansion.
