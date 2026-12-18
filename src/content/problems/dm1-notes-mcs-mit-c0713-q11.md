---
id: "dm1-notes-mcs-mit-c0713-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 35
question_label: "Problem 15.35"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q11.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 719-720 / book pp. 711-712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.35.

Here are the solutions to the next 7 short answer questions, in no particular order. Indicate the solutions for the questions and briefly explain your answers.

1. $\dfrac{n!}{(n-m)!}$ $\quad$ 2. $\dbinom{n+m}{m}$ $\quad$ 3. $(n-m)!$ $\quad$ 4. $m^n$

5. $\dbinom{n-1+m}{m}$ $\quad$ 6. $\dbinom{n-1+m}{n}$ $\quad$ 7. $2^{mn}$ $\quad$ 8. $n^m$

(a) How many length $m$ words can be formed from an $n$-letter alphabet, if no letter is used more than once?

(b) How many length $m$ words can be formed from an $n$-letter alphabet, if letters can be reused?

(c) How many binary relations are there from set $A$ to set $B$ when $|A| = m$ and $|B| = n$?

(d) How many total injective functions are there from set $A$ to set $B$, where $|A| = m$ and $|B| = n \ge m$?

(e) How many ways are there to place a total of $m$ distinguishable balls into $n$ distinguishable urns, with some urns possibly empty or with several balls?

(f) How many ways are there to place a total of $m$ indistinguishable balls into $n$ distinguishable urns, with some urns possibly empty or with several balls?

(g) How many ways are there to put a total of $m$ distinguishable balls into $n$ distinguishable urns with at most one ball in each urn?

## Hint

Translate each question into a choice process and compare with the formulas. For (c) remember that a binary relation is a subset of $A\times B$. For (f) use stars and bars.

## Solution

| Question | Solution | Reason |
| --- | --- | --- |
| (a) | 1 | A word with no repeated letter is an ordered choice of $m$ of the $n$ letters: $n(n-1)\cdots(n-m+1) = n!/(n-m)!$. |
| (b) | 8 | Each of the $m$ positions is filled independently from $n$ letters: $n^m$. |
| (c) | 7 | A binary relation is a subset of $A\times B$, which has $mn$ elements: $2^{mn}$. |
| (d) | 1 | An injection is again an ordered choice of $m$ distinct images from $n$: $n!/(n-m)!$. |
| (e) | 8 | Each of the $m$ distinguishable balls independently picks one of $n$ urns: $n^m$. |
| (f) | 5 | Stars and bars: a distribution is a multiset of $m$ balls over $n$ urns, counted by $\binom{m+n-1}{n-1} = \binom{n-1+m}{m}$. |
| (g) | 1 | Choose distinct urns for the distinguishable balls, in order: $n(n-1)\cdots(n-m+1) = n!/(n-m)!$. |

The unused formulas are 2, 3, 4 and 6. Formula 6, $\binom{n-1+m}{n}$, equals $\binom{n-1+m}{m-1}$ and counts distributions where the first urn is required to be nonempty (or similar variants).
