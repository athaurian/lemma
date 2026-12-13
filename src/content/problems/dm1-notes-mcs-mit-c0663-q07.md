---
id: "dm1-notes-mcs-mit-c0663-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 7
question_label: "15.7"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 703-704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Let $S_{n,k}$ be the possible nonnegative integer solutions to the inequality
$$x_1 + x_2 + \cdots + x_k \le n. \qquad (15.8)$$
That is
$$S_{n,k} := \{(x_1, x_2, \ldots, x_k) \in \mathbb{N}^k \mid (15.8) \text{ is true}\}.$$
Describe a bijection between $S_{n,k}$ and the set of binary strings with $n$ zeroes and $k$ ones.

(b) Let $L_{n,k}$ be the length $k$ weakly increasing sequences of nonnegative integers $\le n$. That is
$$L_{n,k} := \{(y_1, y_2, \ldots, y_k) \in \mathbb{N}^k \mid y_1 \le y_2 \le \cdots \le y_k \le n\}.$$
Describe a bijection between $L_{n,k}$ and $S_{n,k}$.

## Hint

(a) Read the solution as the run lengths of zeroes around $k$ separator ones, with the slack at the end. (b) A weakly increasing sequence is determined by its successive differences.

## Solution

(a) Define
$$f(x_1, \ldots, x_k) = \boxed{0^{x_1}\, 1\, 0^{x_2}\, 1\, \cdots\, 0^{x_k}\, 1\, 0^{\,n - (x_1 + \cdots + x_k)}}.$$
The string has $x_1 + \cdots + x_k + (n - x_1 - \cdots - x_k) = n$ zeroes and $k$ ones, and the prefix sum $x_1 + \cdots + x_k \le n$ guarantees that the final exponent is nonnegative.

This map is invertible: given a binary string with $n$ zeroes and $k$ ones, split it at the ones into $k+1$ runs of zeroes of lengths $z_1, \ldots, z_k, z_{k+1}$ and set $x_i = z_i$ for $i = 1, \ldots, k$. Then $x_1 + \cdots + x_k = n - z_{k+1} \le n$, and $f$ returns the original string. So $f$ is a bijection.

(b) Define $g \colon L_{n,k} \to S_{n,k}$ by
$$g(y_1, \ldots, y_k) = \boxed{(y_1,\ y_2 - y_1,\ \ldots,\ y_k - y_{k-1})}.$$
Each coordinate is nonnegative because the sequence is weakly increasing, and the sum of the coordinates is $y_k \le n$, so the image is in $S_{n,k}$.

This map is invertible: given $(x_1, \ldots, x_k) \in S_{n,k}$, set $y_i = x_1 + \cdots + x_i$. Then $0 \le y_1 \le y_2 \le \cdots \le y_k \le n$, so the result is in $L_{n,k}$, and the two constructions undo each other. Hence $g$ is a bijection.
