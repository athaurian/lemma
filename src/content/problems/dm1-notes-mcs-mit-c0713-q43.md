---
id: "dm1-notes-mcs-mit-c0713-q43"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 67
question_label: "Problem 15.67"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "proof-methods"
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

Problem 15.67.

Prove the following identity by algebraic manipulation and by giving a combinatorial argument:

$$\binom{n}{r}\binom{r}{k} = \binom{n}{k}\binom{n-k}{r-k}$$

## Hint

Algebraically expand both sides into factorials. Combinatorially choose a committee and then a subcommittee in two orders.

## Solution

Algebra. Expanding,

$$\binom{n}{r}\binom{r}{k} = \frac{n!}{r!\,(n-r)!}\cdot\frac{r!}{k!\,(r-k)!} = \frac{n!}{k!\,(r-k)!\,(n-r)!},$$

and

$$\binom{n}{k}\binom{n-k}{r-k} = \frac{n!}{k!\,(n-k)!}\cdot\frac{(n-k)!}{(r-k)!\,(n-r)!} = \frac{n!}{k!\,(r-k)!\,(n-r)!}.$$

The two expressions are equal.

Combinatorial argument. Both sides count the ways to choose an $r$-person committee from $n$ people and then a $k$-person subcommittee of that committee. The left side chooses the committee first ($\binom{n}{r}$) and then the subcommittee ($\binom{r}{k}$). The right side chooses the $k$ subcommittee members first ($\binom{n}{k}$) and then the remaining $r-k$ committee members from the other $n-k$ people ($\binom{n-k}{r-k}$). Both count the same objects.
