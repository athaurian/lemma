---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

33. (a) Show that if a square matrix $A$ satisfies the equation $A^2+2A+I=0$, then $A$ must be invertible. What is the inverse?

(b) Show that if $p(x)$ is a polynomial with a nonzero constant term, and if $A$ is a square matrix for which $p(A)=0$, then $A$ is invertible.

## Hint

Rearrange the equation into the form $AB=I$ and cite the fact that a square matrix with a one-sided inverse is invertible.

## Solution

(a) $A^2+2A+I=0$ gives $A^2+2A=-I$, that is, $A(A+2I)=-I$. Hence $A\cdot\big(-(A+2I)\big)=I$, and since $A$ is square the same product in the other order is also $I$. Thus $A$ is invertible with
$$A^{-1}=-(A+2I)=-A-2I.$$

(b) Write $p(x)=a_0+a_1x+\cdots+a_mx^m$ with $a_0\neq0$. From $p(A)=0$,
$$a_0I+A(a_1I+a_2A+\cdots+a_mA^{m-1})=0,$$
so $A\cdot\Big(-\frac{1}{a_0}(a_1I+a_2A+\cdots+a_mA^{m-1})\Big)=I$. As $A$ is square, it is invertible, with that matrix as its inverse.
