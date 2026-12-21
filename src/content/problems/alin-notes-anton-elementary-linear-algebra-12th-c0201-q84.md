---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 84
question_label: "5"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$, $B$, and $C$ be three distinct noncollinear points in 3-space. Describe the set of all points $P$ that satisfy the vector equation $\overrightarrow{AP} \cdot (\overrightarrow{AB} \times \overrightarrow{AC}) = 0$.

## Hint

The scalar triple product is (up to sign) the volume of the parallelepiped determined by the three vectors, and vanishes exactly when they are coplanar.

## Solution

The vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ are noncollinear, so they span a unique plane $\Pi$ through $A$. The triple product $\overrightarrow{AP} \cdot (\overrightarrow{AB} \times \overrightarrow{AC})$ vanishes exactly when $\overrightarrow{AP}$ lies in $\Pi$, that is, when $P$ lies in $\Pi$. So the set is the plane through $A$, $B$, and $C$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): The plane containing $A$, $B$, and $C$.
