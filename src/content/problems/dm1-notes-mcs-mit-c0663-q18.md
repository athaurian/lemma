---
id: "dm1-notes-mcs-mit-c0663-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 18
question_label: "15.18"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q18.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: exercise 0
    source: md_01/refs/mcs_mit.pdf
    page: 709

---

## Problem

Answer the following quesions using the Generalized Product Rule.

(a) Next week, I'm going to get really fit! On day 1, I'll exercise for 5 minutes. On each subsequent day, I'll exercise 0, 1, 2, or 3 minutes more than the previous day. For example, the number of minutes that I exercise on the seven days of next week might be 5, 6, 9, 9, 9, 11, 12. How many such sequences are possible?

(b) An $r$-permutation of a set is a sequence of $r$ distinct elements of that set. For example, here are all the 2-permutations of $\{a, b, c, d\}$:
$$\begin{array}{ccc} (a,b) & (a,c) & (a,d) \\ (b,a) & (b,c) & (b,d) \\ (c,a) & (c,b) & (c,d) \\ (d,a) & (d,b) & (d,c) \end{array}$$
How many $r$-permutations of an $n$-element set are there? Express your answer using factorial notation.

(c) How many $n \times n$ matrices are there with distinct entries drawn from $\{1, \ldots, p\}$, where $p \ge n^2$?

## Hint

Fill the objects position by position. At each position, count how many values remain available given the earlier choices.

## Solution

(a) The sequence is fixed by the six increments (day 2 through day 7), each chosen independently from $\{0, 1, 2, 3\}$. By the Product Rule there are
$$4^6 = \boxed{4096}$$
sequences.

(b) Choose the entries in order. The first can be any of $n$ elements, the second any of the remaining $n-1$, and in general the $i$-th any of $n - i + 1$. By the Generalized Product Rule the number is
$$n(n-1)(n-2)\cdots(n-r+1) = \boxed{\frac{n!}{(n-r)!}}.$$

(c) An $n \times n$ matrix has $n^2$ entries, filled in some fixed order. The first entry can be any of $p$ values, the second any of $p-1$ remaining values (entries are distinct), and the $i$-th any of $p - i + 1$. Since $p \ge n^2$, all $n^2$ choices are available. The number is
$$p(p-1)\cdots(p - n^2 + 1) = \boxed{\frac{p!}{(p - n^2)!}}.$$
