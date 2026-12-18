---
id: "dm1-notes-mcs-mit-c0713-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 29
question_label: "Problem 15.29"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q05.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 715 / book p. 707)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.29.

Find the coefficients of

(a) $x^5$ in $(1+x)^{11}$

(b) $x^8y^9$ in $(3x+2y)^{17}$

(c) $a^6b^6$ in $(a^2+b^3)^5$

## Hint

Use the Binomial Theorem and pick the term with the required powers. In (b) remember to include the coefficients $3$ and $2$ raised to the chosen powers.

## Solution

(a) The $x^5$ term of $(1+x)^{11}$ is $\binom{11}{5}x^5$, so the coefficient is

$$\binom{11}{5} = \boxed{462}.$$

(b) The term of $(3x+2y)^{17}$ with $x^8y^9$ is $\binom{17}{8}(3x)^8(2y)^9$, so the coefficient is

$$\binom{17}{8}\,3^8\,2^9 = 24{,}310\cdot 6{,}561\cdot 512 = \boxed{81{,}662{,}929{,}920}.$$

(c) In $(a^2+b^3)^5$ the general term is $\binom{5}{i}(a^2)^i(b^3)^{5-i} = \binom{5}{i}a^{2i}b^{15-3i}$. For $a^6b^6$ we need $2i=6$ and $15-3i=6$, both giving $i=3$, so the coefficient is

$$\binom{5}{3} = \boxed{10}.$$
