---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q203.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{b}$ and $W$ be as in Exercise 23. Find vectors $\mathbf{w}_{1}$ in $W$ and $\mathbf{w}_{2}$ in $W^{\perp}$ such that $\mathbf{b} = \mathbf{w}_{1} + \mathbf{w}_{2}$.

## Hint

Exercise 23 has $\mathbf{b} = (1, 2, 0, -2)$ and $W = \operatorname{span}\{(1, 1, 1, 1), (1, 1, -1, -1)\}$. Take $\mathbf{w}_{1} = \operatorname{proj}_{W}\mathbf{b}$ and $\mathbf{w}_{2} = \mathbf{b} - \mathbf{w}_{1}$.

## Solution

The basis of $W$ is orthogonal with squared norms $4$. From Exercise 23,
$$\mathbf{w}_{1} = \operatorname{proj}_{W}\mathbf{b} = \frac{1}{4}(1, 1, 1, 1) + \frac{5}{4}(1, 1, -1, -1) = \left(\frac{3}{2}, \frac{3}{2}, -1, -1\right).$$
Then
$$\mathbf{w}_{2} = \mathbf{b} - \mathbf{w}_{1} = \left(1 - \frac{3}{2}, 2 - \frac{3}{2}, 0 + 1, -2 + 1\right) = \left(-\frac{1}{2}, \frac{1}{2}, 1, -1\right).$$
Check: the inner products of $\mathbf{w}_{2}$ with the two basis vectors of $W$ are both $0$, so $\mathbf{w}_{2}$ lies in $W^{\perp}$, and $\mathbf{w}_{1} + \mathbf{w}_{2} = \mathbf{b}$.
