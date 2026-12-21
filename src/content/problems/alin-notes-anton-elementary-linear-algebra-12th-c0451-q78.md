---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 78
question_label: "8.1 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q78.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, use the given information to find the rank of the linear transformation $T$.

a. $T : \mathbb{R}^{7} \to M_{32}$ has nullity $2$.

b. $T : P_3 \to \mathbb{R}$ has nullity $1$.

c. The null space of $T : P_5 \to P_5$ is $P_5$.

d. $T : P_n \to M_{mn}$ has nullity $3$.

## Hint

Use $\operatorname{rank}(T) = \dim(\text{domain}) - \operatorname{nullity}(T)$.

## Solution

**a.** $\dim(\mathbb{R}^{7}) = 7$, so rank $= 7 - 2 = 5$.

**b.** $\dim(P_3) = 4$, so rank $= 4 - 1 = 3$.

**c.** The null space is the whole domain, so rank $= 6 - 6 = 0$.

**d.** $\dim(P_n) = n+1$, so rank $= n+1-3 = n-2$.
