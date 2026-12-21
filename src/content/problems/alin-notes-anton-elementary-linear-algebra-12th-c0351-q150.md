---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 150
question_label: "6.2 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "true"
  - "true"
  - "false"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. If $u$ is orthogonal to every vector of a subspace $W$, then $u = 0$.

b. If $u$ is a vector in both $W$ and $W^\perp$, then $u = 0$.

c. If $u$ and $v$ are vectors in $W^\perp$, then $u+v$ is in $W^\perp$.

d. If $u$ is a vector in $W^\perp$ and $k$ is a real number, then $ku$ is in $W^\perp$.

e. If $u$ and $v$ are orthogonal, then $|\langle u,v\rangle| = \|u\|\|v\|$.

f. If $u$ and $v$ are orthogonal, then $\|u+v\| = \|u\|+\|v\|$.

## Hint

Recall that $W^\perp$ is a subspace, and test the claims about orthogonal vectors with simple examples such as $e_1, e_2$ in $R^2$.

## Solution

a. False. In $R^2$ with $W = \operatorname{span}\{(1,0)\}$, the vector $u = (0,1)$ is orthogonal to every vector of $W$ but $u \neq 0$. (The claim would be true if $W$ were the whole space.)

b. True. If $u\in W$ and $u\in W^\perp$, then $\langle u,u\rangle = 0$, so $u = 0$.

c. True. $W^\perp$ is a subspace, so it is closed under addition.

d. True. $W^\perp$ is a subspace, so it is closed under scalar multiplication.

e. False. If $u,v$ are orthogonal then $\langle u,v\rangle = 0$, but $\|u\|\|v\| \neq 0$ whenever both are nonzero (for example $e_1, e_2$ in $R^2$). The equality $|\langle u,v\rangle| = \|u\|\|v\|$ holds only when the vectors are linearly dependent.

f. False. For orthogonal nonzero vectors, $\|u+v\| = \sqrt{\|u\|^2+\|v\|^2}$, which is strictly less than $\|u\|+\|v\|$ (for example $\sqrt2 \neq 2$ for $e_1,e_2$).
