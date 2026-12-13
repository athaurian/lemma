---
id: "dm1-notes-mcs-mit-c0111-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 30
question_label: "4.30"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q030.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 139)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $L_n$ be the length-$n$ sequences of digits $[0..9]$ whose sum of digits is less than $9n/2$, and let $G_n$ be the length-$n$ sequences of digits $[0..9]$ whose sum of digits is greater than $9n/2$. For example, $2134 \in L_4$ and $9786 \in G_4$.

Describe a simple bijection between $L_n$ and $G_n$. Prove carefully that your mapping is a bijection by verifying that it is a function, total, injective, and surjective.

## Hint

Pair each digit $d$ with $9 - d$. A sequence and its digitwise complement have digit sums adding to $9n$.

## Solution

Define the complement map $\varphi$ by
$$\varphi(d_1, d_2, \ldots, d_n) = (9 - d_1, 9 - d_2, \ldots, 9 - d_n).$$

It is a function and total: every digit sequence has exactly one image, and each $9 - d_i$ is again a digit in $[0..9]$.

Injective: if $\varphi(s) = \varphi(t)$, then $9 - s_i = 9 - t_i$ for each $i$, hence $s_i = t_i$ and $s = t$.

Surjective onto $G_n$: the map is its own inverse, $\varphi(\varphi(s)) = s$. If $g = \varphi(s)$ for some $s$, then $s = \varphi(g)$. So it remains to check that $\varphi$ maps $L_n$ into $G_n$ and vice versa. If $\sum_i d_i < 9n/2$, then
$$\sum_i (9 - d_i) = 9n - \sum_i d_i > 9n - 9n/2 = 9n/2,$$
so $\varphi(s) \in G_n$; the converse is the same computation with the inequality reversed. Hence $\varphi$ is a total injective function from $L_n$ onto $G_n$, that is, a bijection.

## Rubric Notes

(No rubric exists for this unit.)
