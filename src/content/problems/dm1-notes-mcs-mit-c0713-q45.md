---
id: "dm1-notes-mcs-mit-c0713-q45"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 69
question_label: "Problem 15.69"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q45.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 736-737 / book pp. 728-729)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.69.

According to the Multinomial theorem, $(w+x+y+z)^n$ can be expressed as a sum of terms of the form

$$
\binom{n}{r_1,r_2,r_3,r_4} w^{r_1}x^{r_2}y^{r_3}z^{r_4}.
$$

(a) How many terms are there in the sum?

(b) The sum of these multinomial coefficients has an easily expressed value. What is it?

$$
\sum_{\substack{r_1+r_2+r_3+r_4=n \\ r_i \in \mathbb{N}}} \binom{n}{r_1,r_2,r_3,r_4} = ? \tag{15.26}
$$

Hint: How many terms are there when $(w+x+y+z)^n$ is expressed as a sum of monomials in $w,x,y,z$ before terms with like powers of these variables are collected together under a single coefficient?

## Hint

A term corresponds to a nonnegative quadruple summing to $n$ (stars and bars). For (b), set $w=x=y=z=1$, or count the monomials before collection.

## Solution

(a) The terms correspond to the nonnegative integer solutions of $r_1+r_2+r_3+r_4 = n$, which number

$$
\boxed{\binom{n+3}{3}}
$$

by stars and bars.

(b) Setting $w = x = y = z = 1$ in the Multinomial Theorem gives

$$
\sum_{r_1+r_2+r_3+r_4=n} \binom{n}{r_1,r_2,r_3,r_4} = (1+1+1+1)^n = \boxed{4^n}.
$$

Equivalently, expanding the product $(w+x+y+z)^n$ before collecting like terms gives $4^n$ monomials (one per way to choose a variable from each of the $n$ factors), which are then grouped into the $\binom{n+3}{3}$ collected terms.
