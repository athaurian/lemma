---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

22. Prove: If $\mathbf{x}^TA\mathbf{x}$ is a quadratic form whose minimum and maximum values subject to the constraint $\|\mathbf{x}\| = 1$ are $m$ and $M$, respectively, then for each number $c$ in the interval $m \le c \le M$, there is a unit vector $\mathbf{x}_c$ such that $\mathbf{x}_c^TA\mathbf{x}_c = c$. [Hint: In the case where $m < M$, let $\mathbf{u}_m$ and $\mathbf{u}_M$ be unit eigenvectors of $A$ such that $\mathbf{u}_m^TA\mathbf{u}_m = m$ and $\mathbf{u}_M^TA\mathbf{u}_M = M$, and let
$$\mathbf{x}_c = \sqrt{\frac{M-c}{M-m}}\,\mathbf{u}_m + \sqrt{\frac{c-m}{M-m}}\,\mathbf{u}_M$$
Show that $\mathbf{x}_c^TA\mathbf{x}_c = c$.]

## Hint

The two eigenvectors are orthogonal, so the cross terms vanish when you expand $\mathbf{x}_c^TA\mathbf{x}_c$.

## Solution

If $m = M$, take $\mathbf{x}_c = \mathbf{u}_m$ for $c = m$. Now assume $m < M$ and let $\mathbf{u}_m$, $\mathbf{u}_M$ be unit eigenvectors with $\mathbf{u}_m^TA\mathbf{u}_m = m$ and $\mathbf{u}_M^TA\mathbf{u}_M = M$. They correspond to distinct eigenvalues, hence are orthogonal, so $\mathbf{u}_m^T\mathbf{u}_M = 0$.

With
$$\mathbf{x}_c = \sqrt{\frac{M-c}{M-m}}\,\mathbf{u}_m + \sqrt{\frac{c-m}{M-m}}\,\mathbf{u}_M,$$
we have
$$\|\mathbf{x}_c\|^2 = \frac{M-c}{M-m} + \frac{c-m}{M-m} = 1,$$
so $\mathbf{x}_c$ is a unit vector, and
$$\mathbf{x}_c^TA\mathbf{x}_c = \frac{M-c}{M-m}\,m + \frac{c-m}{M-m}\,M = \frac{mM - mc + cM - mM}{M-m} = \frac{c(M-m)}{M-m} = c.$$
