---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 77
question_label: "8.1 Exercise 13"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, use the given information to find the nullity of the linear transformation $T$.

a. $T : \mathbb{R}^{5} \to P_5$ has rank $3$.

b. $T : P_4 \to P_3$ has rank $1$.

c. The range of $T : M_{mn} \to \mathbb{R}^{3}$ is $\mathbb{R}^{3}$.

d. $T : M_{22} \to M_{22}$ has rank $3$.

## Hint

Use the dimension theorem $\operatorname{rank}(T) + \operatorname{nullity}(T) = \dim(\text{domain})$.

## Solution

**a.** $\dim(\mathbb{R}^{5}) = 5$, so nullity $= 5 - 3 = 2$.

**b.** $\dim(P_4) = 5$, so nullity $= 5 - 1 = 4$.

**c.** The range has dimension $3$, and $\dim(M_{mn}) = mn$, so nullity $= mn - 3$.

**d.** $\dim(M_{22}) = 4$, so nullity $= 4 - 3 = 1$.
