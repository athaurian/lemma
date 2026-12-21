---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 63
question_label: "4.5 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "false"
  - "true"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(e) determine whether the statement is true or false, and justify your answer.

a. If $V = \operatorname{span}\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$, then $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ is a basis for $V$.

b. Every linearly independent subset of a vector space $V$ is a basis for $V$.

c. If $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ is a basis for a vector space $V$, then every vector in $V$ can be expressed as a linear combination of $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n$.

d. The coordinate vector of a vector $\mathbf{x}$ in $\mathbb{R}^n$ relative to the standard basis for $\mathbb{R}^n$ is $\mathbf{x}$.

e. Every basis of $P_4$ contains at least one polynomial of degree 3 or less.

## Hint

A basis must both span and be linearly independent. For (e), try to build a basis whose members all have degree exactly 4.

## Solution

**a. False.** The spanning set may be linearly dependent. For example, $\{(1,0),(2,0)\}$ spans the $x$-axis in $\mathbb{R}^2$ but is not a basis.

**b. False.** The set may fail to span. For example, $\{(1,0)\}$ is linearly independent in $\mathbb{R}^2$ but is not a basis.

**c. True.** Every vector in $V$ is a linear combination of the basis vectors by the spanning property.

**d. True.** The coordinates of $\mathbf{x} = (x_1, \ldots, x_n)$ relative to $\{e_1, \ldots, e_n\}$ are exactly $x_1, \ldots, x_n$.

**e. False.** The five polynomials
$$x^4, \quad x^4 + 1, \quad x^4 + x, \quad x^4 + x^2, \quad x^4 + x^3$$
all have degree $4$ and are linearly independent (subtracting the first from the others gives $1, x, x^2, x^3$), so they form a basis of $P_4$.
