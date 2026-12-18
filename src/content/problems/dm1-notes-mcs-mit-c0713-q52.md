---
id: "dm1-notes-mcs-mit-c0713-q52"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 76
question_label: "Problem 15.76"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q52.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 739-740 / book pp. 731-732)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 15.6.5
    source: md_01/refs/mcs_mit.pdf
    page: 679
    excerpt: "Theorem 15.6.5 (Multinomial Theorem). For all n 2 N, k1 C\x01\x01\x01Ckm Dn ! n km z k1 z k2 \x01 \x01 \x01 zm : k1 ; k2 ; : : : ; km 1 2 But you’ll be better off remembering the reasoning behind the Multinomial Theorem rather than this cumbersome formal statement."

---

## Problem

Problem 15.76.

According to the Multinomial Theorem 15.6.5, $(x_1+x_2+\cdots+x_k)^n$ can be expressed as a sum of terms of the form

$$
\binom{n}{r_1,r_2,\ldots,r_k} x_1^{r_1}x_2^{r_2}\cdots x_k^{r_k}.
$$

(a) How many terms are there in the sum?

(b) The sum of these multinomial coefficients has an easily expressed value:

$$
\sum_{\substack{r_1+r_2+\cdots+r_k=n \\ r_i \in \mathbb{N}}} \binom{n}{r_1,r_2,\ldots,r_k} = k^n \tag{15.29}
$$

Give a combinatorial proof of this identity.

Hint: How many terms are there when $(x_1+x_2+\cdots+x_k)^n$ is expressed as a sum of monomials in $x_i$ before terms with like powers of these variables are collected together under a single coefficient?

## Hint

The exponents form a nonnegative composition of $n$ into $k$ parts, counted by stars and bars. For (b) either set every $x_i = 1$ or count monomials before collection.

## Solution

(a) The terms correspond to the nonnegative integer solutions of $r_1+\cdots+r_k = n$, which number $\boxed{\binom{n+k-1}{k-1}}$ by stars and bars.

(b) Combinatorial proof: expanding $(x_1+\cdots+x_k)^n$ before collecting like terms corresponds to choosing, for each of the $n$ factors, one of the $k$ variables. There are $k^n$ such choices, one per monomial. Collecting monomials with the same exponent vector gives the coefficient $\binom{n}{r_1,\ldots,r_k}$ for the term $x_1^{r_1}\cdots x_k^{r_k}$, so the sum of all coefficients is the total number of monomials, $k^n$.

Equivalently, put $x_1 = \cdots = x_k = 1$ in the Multinomial Theorem.
