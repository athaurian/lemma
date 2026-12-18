---
id: dm1-notes-rosen-discrete-math-8e-c0428-q177
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 2
question_label: 6.4 Exercise 2
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q177.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 466)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q176
references:
  - kind: example
    label: Example 1
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 460
    excerpt: EXAMPLE 1 The binomial theorem gives the coeﬃcients of the expansion of powers of binomial expressions. A binomial expression is simply the sum of two terms, such as x + y. (The terms can be products of constants and variables, but that does not concern us here.) Example 1 illustrates how the coeﬃcients in a typical expansion can be found and prepares us for the statement of the binomial theorem. The expansion of (x + y)3 can be found using combinatorial reasoning instead of multiplying the three terms out. When (x + y)3 = (x + y)(x + y)(x + y) is expanded, all products of a term in the first sum, a term in the second sum, and a term in the third sum are added.

---

## Problem

Find the expansion of $(x + y)^5$

a) using combinatorial reasoning, as in Example 1.

b) using the binomial theorem.

## Hint

The coefficient of $x^{5-j}y^j$ is $\binom{5}{j}$.

## Solution

a) A term $x^{5-j}y^j$ comes from choosing $y$ in $j$ of the five factors, so its coefficient is $\binom{5}{j}$:
$$(x+y)^5 = \boxed{x^5 + 5x^4y + 10x^3y^2 + 10x^2y^3 + 5xy^4 + y^5}.$$

b) The binomial theorem gives $(x+y)^5 = \boxed{\sum_{j=0}^{5}\binom{5}{j}x^{5-j}y^j}$, the same expansion.
