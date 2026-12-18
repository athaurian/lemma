---
id: "dm1-notes-mcs-mit-c0613-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 19
question_label: "14.19"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 653)"
has_diagram: false
---

## Problem

Let $f(n) = n^3$. For each function $g(n)$ in the table below, indicate which of the indicated asymptotic relations hold.

| $g(n)$ | $f=O(g)$ | $f=o(g)$ | $g=O(f)$ | $g=o(f)$ |
| --- | --- | --- | --- | --- |
| $6\cdot 5^n - 4n^2 + 3n^3$ | | | | |
| $n^3 \log n$ | | | | |
| $(\sin(\pi n/2)+2)n^3$ | | | | |
| $n^{\sin(\pi n/2)+2}$ | | | | |
| $\log n!$ | | | | |
| $e^{0.2n} - 100n^3$ | | | | |

## Hint

For each row compute the ratio $f(n)/g(n)$ and decide whether it is bounded and whether it tends to 0. Multiplying by a constant or a bounded oscillating factor answers the $O$ and $o$ questions in both directions.

## Solution

Row by row (the entries are $f=O(g)$, $f=o(g)$, $g=O(f)$, $g=o(f)$):

1. $6\cdot5^n-4n^2+3n^3$: yes, yes, no, no. The exponential $5^n$ dominates $n^3$.
2. $n^3\log n$: yes, yes, no, no. $n^3/(n^3\log n)=1/\log n \to 0$, but $g/f=\log n \to \infty$.
3. $(\sin(\pi n/2)+2)n^3$: yes, no, yes, no. The factor lies between 1 and 3, so $f$ and $g$ are within constant factors, but $f/g$ does not converge to 0 (it is $1/3$ along $\sin=1$).
4. $n^{\sin(\pi n/2)+2}$: no, no, yes, no. The exponent oscillates between 1 and 3, so $g \le n^3$ always, but $f/g = n^{1-\sin(\pi n/2)}$ equals 1 infinitely often.
5. $\log n!$: no, no, yes, yes. $\log n! \sim n\log n$, which is much smaller than $n^3$.
6. $e^{0.2n}-100n^3$: yes, yes, no, no. The exponential dominates every polynomial.

## Rubric Notes

The table has no single key, so each row is graded independently. The oscillating rows (3 and 4) are the ones that require examining subsequences.
