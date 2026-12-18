---
id: "dm1-notes-mcs-mit-c0713-q48"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 72
question_label: "Problem 15.72"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q48.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 737-738 / book pp. 729-730)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.72.

When an integer $k$ occurs as the $k$th element of a sequence, we'll say it is "in place" in the sequence. For example, in the sequence

$$
12453678
$$

precisely the integers $1, 2, 6, 7$ and $8$ occur in place. We're going to classify the sequences of distinct integers from 1 to $n$, that is the permutations of $[1..n]$, according to which integers do not occur "in place." Then we'll use this classification to prove the combinatorial identity$^{11}$

$$
n! = 1 + \sum_{k=1}^{n}(k-1)\cdot(k-1)! \tag{15.28}
$$

If $\pi$ is a permutation of $[1..n]$, let $\text{mnp}(\pi)$ be the maximum integer in $[1..n]$ that does not occur in place in $\pi$. For example, for $n = 8$,

$$
\text{mnp}(12345687) = 8,
$$
$$
\text{mnp}(21345678) = 2,
$$
$$
\text{mnp}(23145678) = 3.
$$

(a) For how many permutations of $[1..n]$ is every element in place?

(b) How many permutations $\pi$ of $[1..n]$ have $\text{mnp}(\pi) = 1$?

(c) How many permutations $\pi$ of $[1..n]$ have $\text{mnp}(\pi) = k$?

(d) Conclude the equation (15.28).

$^{11}$ This problem is based on "Use of everywhere divergent generating function," mathoverflow, response 8,147 by Aaron Meyerowitz, Nov. 12, 2010.

## Hint

If $\text{mnp}(\pi) = k$, then $k$ is misplaced and every integer larger than $k$ is in place, so the first $k$ positions hold a permutation of $\{1,\ldots,k\}$ with $k$ not at position $k$.

## Solution

(a) Only the identity permutation has every element in place, so the answer is 1.

(b) None. If 1 is not in place, some $j \ge 2$ occupies position 1 and is itself not in place, so $\text{mnp}(\pi) \ge j \ge 2$. Hence there are 0 permutations with $\text{mnp}(\pi)=1$.

(c) For $k \ge 2$, $\text{mnp}(\pi) = k$ means $k$ is not in place while $k+1, \ldots, n$ are all in place. Then positions $k+1,\ldots,n$ are fixed, and positions $1,\ldots,k$ hold a permutation of $\{1,\ldots,k\}$ in which $k$ is not at position $k$. There are

$$
k! - (k-1)! = \boxed{(k-1)\cdot(k-1)!}
$$

such permutations.

(d) Every permutation is either the identity (counted once in (a)) or has a unique value $\text{mnp}(\pi) \in \{2,\ldots,n\}$. Summing the counts from (b) and (c),

$$
n! = 1 + \sum_{k=1}^{n}(k-1)(k-1)!,
$$

where the $k=1$ term is zero.
