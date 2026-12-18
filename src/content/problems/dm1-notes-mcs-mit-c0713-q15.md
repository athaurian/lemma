---
id: "dm1-notes-mcs-mit-c0713-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 39
question_label: "Problem 15.39"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 721-722 / book pp. 713-714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.39.

Solve the following problems using the pigeonhole principle. For each problem, try to identify the pigeons, the pigeonholes, and a rule assigning each pigeon to a pigeonhole.

(a) In a certain Institute of Technology, every ID number starts with a 9. Suppose that each of the 75 students in a class sums the nine digits of their ID number. Explain why two people must arrive at the same sum.

(b) In every set of 100 integers, there exist two whose difference is a multiple of 37.

(c) For any five points inside a unit square (not on the boundary), there are two points at distance less than $1/\sqrt{2}$.

(d) Show that if $n+1$ numbers are selected from $\{1,2,3,\ldots,2n\}$, two must be consecutive, that is, equal to $k$ and $k+1$ for some $k$.

## Hint

Name the holes explicitly in each part: possible digit sums, residues modulo 37, four half-square quadrants, and the $n$ pairs $\{1,2\},\{3,4\},\ldots$.

## Solution

(a) The pigeons are the 75 students and the holes are the possible digit sums. Since the first digit is 9, a nine-digit sum ranges from $9+0+\cdots+0=9$ to $9+9+\cdots+9=81$, so there are $81-9+1 = 73$ possible sums. Since $75 > 73$, two students have the same sum.

(b) The pigeons are the 100 integers and the holes are their remainders modulo 37, of which there are 37. Since $100 > 37$, two integers, say $a$ and $b$, have the same remainder, so $37 \mid (a-b)$.

(c) The pigeons are the five points and the holes are the four quadrants of the unit square (each a square of side $1/2$). Two points lie in the same quadrant, so their distance is at most the diagonal of that quadrant, $\sqrt{(1/2)^2+(1/2)^2} = 1/\sqrt{2}$. Equality would require both points to be at opposite corners of the quadrant, but those corners are either on the boundary of the unit square or the common center, and two distinct interior points cannot realize two opposite corners, so the distance is strictly less than $1/\sqrt{2}$.

(d) The pigeons are the $n+1$ selected numbers and the holes are the $n$ pairs $\{1,2\}, \{3,4\}, \ldots, \{2n-1, 2n\}$. Two selected numbers fall in the same pair, and the two elements of each pair are consecutive.
