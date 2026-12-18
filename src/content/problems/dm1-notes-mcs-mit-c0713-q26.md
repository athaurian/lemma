---
id: "dm1-notes-mcs-mit-c0713-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 50
question_label: "Problem 15.50"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 725 / book p. 717)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.50.

Suppose $2n+1$ numbers are selected from $\{1,2,3,\ldots,4n\}$. Using the Pigeonhole Principle, show that for any positive integer $j$ that divides $2n$, there must be two selected numbers whose difference is $j$. Clearly indicate what are the pigeons, holes, and rules for assigning a pigeon to a hole.

## Hint

Group the $4n$ numbers by their remainders modulo $j$. Since $j \mid 2n$, each remainder class has $4n/j$ numbers, an even multiple of $j$, and can be split into holes of the form $\{r, r+j\}$.

## Solution

Fix $j$ with $j \mid 2n$ and let $q = 2n/j$.

Define the holes as follows. For each remainder $r \in \{0, 1, \ldots, j-1\}$, the numbers in $\{1,\ldots,4n\}$ congruent to $r \pmod j$ number exactly $4n/j = 2q$. Pair them up in increasing order as

$$\{r', r'+j\},\ \{r'+2j, r'+3j\},\ \ldots$$

where $r'$ is the smallest member of the class. Each pair is a hole, so there are $j \cdot q = 2n$ holes, each consisting of two numbers whose difference is $j$.

- **Pigeons:** the $2n+1$ selected numbers.
- **Holes:** the $2n$ pairs above.
- **Rule:** assign each selected number to the pair containing it.

Since $2n+1 > 2n$, two selected numbers land in the same pair, and the two members of a pair differ by $j$.
