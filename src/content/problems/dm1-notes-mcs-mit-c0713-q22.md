---
id: "dm1-notes-mcs-mit-c0713-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 46
question_label: "Problem 15.46"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 723 / book p. 715)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.46.

(a) Show that any odd integer $x$ in the range $10^9 < x < 2\cdot 10^9$ containing all ten digits $0,1,\ldots,9$ must have consecutive even digits.

Hint: What can you conclude about the parities of the first and last digit?

(b) Show that there are 2 vertices of equal degree in any finite undirected graph with $n \ge 2$ vertices.

Hint: Cases conditioned upon the existence of a degree zero vertex.

## Hint

In (a) the number has exactly ten digits, starts with 1 and ends with an odd digit. If no two even digits were consecutive they would have to occupy alternating positions. In (b) the $n$ degrees lie in $\{0,1,\ldots,n-1\}$ but 0 and $n-1$ cannot both occur.

## Solution

(a) Since $10^9 < x < 2\cdot 10^9$, $x$ has exactly ten digits and its first digit is 1. Since $x$ is odd, its last digit is odd. Since $x$ contains all ten digits, each of $0,1,\ldots,9$ appears exactly once.

Suppose for contradiction that no two even digits are consecutive. The five even digits then occupy five positions of the ten, no two adjacent. In a line of ten positions, five pairwise non-adjacent positions must be $1,3,5,7,9$ (any other choice would leave two adjacent or run out of room). Then position 1, the leading digit, is even. But the leading digit is 1, which is odd. Contradiction. Hence two even digits are consecutive.

(b) Let $d_1, \ldots, d_n$ be the degrees, each in $\{0,1,\ldots,n-1\}$.

Case 1, some vertex has degree 0. Then no vertex is joined to it, so no vertex has degree $n-1$. The $n$ degrees then take values in the $n-1$ element set $\{0,1,\ldots,n-2\}$, so two are equal by the pigeonhole principle.

Case 2, no vertex has degree 0. Then all $n$ degrees lie in the $n-1$ element set $\{1,2,\ldots,n-1\}$, so again two are equal.

In both cases two vertices have the same degree.
