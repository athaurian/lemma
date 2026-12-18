---
id: "dm1-notes-mcs-mit-c0713-q44"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 68
question_label: "Problem 15.68"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 736 / book p. 728)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.68.

Give a combinatorial proof for this identity:

$$\sum_{\substack{i+j+k=n \\ i,j,k \ge 0}} \binom{n}{i,j,k} = 3^n$$

## Hint

Count length-$n$ strings over a three-letter alphabet by the number of occurrences of each letter.

## Solution

Let $S$ be the set of length-$n$ words over the alphabet $\{a,b,c\}$. On one hand $|S| = 3^n$, one of three choices per position.

On the other hand, classify a word by the triple $(i,j,k)$ where $i$, $j$, $k$ are the numbers of $a$'s, $b$'s and $c$'s. Such a triple satisfies $i+j+k=n$ and $i,j,k \ge 0$. For a fixed triple, the number of words is the multinomial coefficient $\binom{n}{i,j,k} = n!/(i!\,j!\,k!)$, obtained by choosing which $i$ positions hold $a$, which $j$ of the rest hold $b$, and filling the rest with $c$.

Since every word has exactly one such triple,

$$3^n = |S| = \sum_{\substack{i+j+k=n \\ i,j,k\ge 0}} \binom{n}{i,j,k}.$$
