---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q204.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{b}$ and $W$ be as in Exercise 25. Find vectors $\mathbf{w}_{1}$ in $W$ and $\mathbf{w}_{2}$ in $W^{\perp}$ such that $\mathbf{b} = \mathbf{w}_{1} + \mathbf{w}_{2}$.

## Hint

Exercise 25 has $\mathbf{b} = (1, 2, 0, -1)$ and $W$ spanned by three orthonormal vectors. Take $\mathbf{w}_{1} = \operatorname{proj}_{W}\mathbf{b}$ and $\mathbf{w}_{2} = \mathbf{b} - \mathbf{w}_{1}$.

## Solution

Since the basis of $W$ is orthonormal, $\mathbf{w}_{1} = \operatorname{proj}_{W}\mathbf{b}$ is computed in Exercise 25:
$$\mathbf{w}_{1} = \left(\frac{23}{18}, \frac{11}{6}, -\frac{1}{18}, -\frac{17}{18}\right).$$
Then
$$\mathbf{w}_{2} = \mathbf{b} - \mathbf{w}_{1} = \left(1 - \frac{23}{18}, 2 - \frac{11}{6}, 0 + \frac{1}{18}, -1 + \frac{17}{18}\right) = \left(-\frac{5}{18}, \frac{1}{6}, \frac{1}{18}, -\frac{1}{18}\right).$$
The vector $\mathbf{w}_{2}$ lies in $W^{\perp}$ because it is orthogonal to each of the three basis vectors of $W$ (checked in Exercise 25), and $\mathbf{w}_{1} + \mathbf{w}_{2} = \mathbf{b}$.
