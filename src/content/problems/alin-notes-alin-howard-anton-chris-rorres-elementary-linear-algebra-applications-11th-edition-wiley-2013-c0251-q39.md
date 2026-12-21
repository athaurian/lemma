---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 39
question_label: "4.8 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $A$ is an $m \times n$ matrix, what is the largest possible value for its rank and the smallest possible value for its nullity?

## Hint

The rank is bounded by both dimensions, and $\operatorname{rank} + \operatorname{nullity} = n$.

## Solution

The largest possible rank is $\min(m, n)$, since the rank cannot exceed the number of rows $m$ or the number of columns $n$.

The smallest possible nullity is then

$$n - \min(m, n) = \max(0, n - m).$$

When $m \ge n$ this is $0$ (the nullity can be zero), and when $m < n$ it is $n - m$.
