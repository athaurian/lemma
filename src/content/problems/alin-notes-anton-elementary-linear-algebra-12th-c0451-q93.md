---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 93
question_label: "8.1 Exercise 29"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q93.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required)

a. Let $D : P_3 \to P_2$ be the differentiation transformation $D(p) = p'(x)$. What is the kernel of $D$?

b. Let $J : P_1 \to \mathbb{R}$ be the integration transformation $J(p) = \int_{-1}^{1} p(x)\,dx$. What is the kernel of $J$?

## Hint

In (a) ask which polynomials have zero derivative. In (b) write $p(x) = a + bx$ and integrate.

## Solution

**a.** $p'(x) = 0$ exactly for constant polynomials, so $\ker(D) = \operatorname{span}\{1\} = P_0$.

**b.** For $p(x) = a + bx$, $\int_{-1}^{1}(a+bx)\,dx = 2a$, so $J(p) = 0$ exactly when $a = 0$. Hence $\ker(J) = \operatorname{span}\{x\}$.
