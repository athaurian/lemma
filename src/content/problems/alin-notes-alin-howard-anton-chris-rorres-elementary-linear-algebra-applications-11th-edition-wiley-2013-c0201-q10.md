---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

The set of all real-valued functions $f$ defined everywhere on the real line and such that $f(1) = 0$ with the operations used in Example 6.

## Hint

Check that the condition $f(1) = 0$ is preserved by pointwise addition and scalar multiplication.

## Solution

With the pointwise operations of Example 6, let $W = \{f : f(1) = 0\}$. If $f, g \in W$, then
$$(f + g)(1) = f(1) + g(1) = 0 + 0 = 0, \qquad (kf)(1) = kf(1) = k \cdot 0 = 0,$$
so $W$ is closed under addition and scalar multiplication. The zero function lies in $W$, so $W$ is a subspace of $F(-\infty, \infty)$. Axioms 2-5 and 7-10 are inherited from $F(-\infty, \infty)$, and Axioms 1 and 6 were just checked. Hence $W$ is a vector space.
