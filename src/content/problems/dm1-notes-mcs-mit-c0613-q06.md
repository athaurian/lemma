---
id: "dm1-notes-mcs-mit-c0613-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 6
question_label: "14.6"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q06.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 646)"
has_diagram: false
---

## Problem

Find a closed form for each of the following sums:

(a) $\displaystyle\sum_{i=1}^{n}\left(\frac{1}{i+2012}-\frac{1}{i+2013}\right)$.

(b) Assuming the following sum equals a polynomial in $n$, find the polynomial. Then verify by induction that the sum equals the polynomial you find.

$$\sum_{i=1}^{n} i^3$$

## Hint

(a) The terms telescope. Each denominator appears once positive and once negative in consecutive terms.

(b) Guess a quartic $an^4+bn^3+cn^2+dn+e$. Evaluating the sum for $n=0,1,2$ and $n=3,4$ produces five linear equations, and solving them yields the coefficients, which are then proved correct by induction.

## Solution

(a) Writing $j=i+2012$, the sum is $\sum_{j=2013}^{n+2012}\left(\frac1j-\frac1{j+1}\right)$. Every interior term cancels, leaving

$$\frac{1}{2013}-\frac{1}{n+2013}=\boxed{\frac{n}{2013(n+2013)}}.$$

(b) The sum is a quartic in $n$. For $n \le 4$ the values are $0,1,9,36,100$, and solving the resulting linear system for $an^4+bn^3+cn^2+dn+e$ yields $a=\frac14$, $b=\frac12$, $c=\frac14$, $d=e=0$, that is,

$$\sum_{i=1}^{n} i^3 = \frac{n^4+2n^3+n^2}{4} = \boxed{\left(\frac{n(n+1)}{2}\right)^2}.$$

For the induction, the formula is true for $n=0$. If it is true for $n$, then

$$\sum_{i=1}^{n+1} i^3 = \left(\frac{n(n+1)}{2}\right)^2 + (n+1)^3 = \frac{(n+1)^2}{4}\left(n^2+4(n+1)\right) = \frac{(n+1)^2(n+2)^2}{4},$$

which is the formula for $n+1$. The polynomial is correct for all $n \ge 0$.
