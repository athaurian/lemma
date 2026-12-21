---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 102
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 215)"
rubric_files: []
has_diagram: false
---

## Problem

Show that in 3-space the distance $d$ from a point $P$ to the line $L$ through points $A$ and $B$ can be expressed as
$$d = \frac{\|\overrightarrow{AP} \times \overrightarrow{AB}\|}{\|\overrightarrow{AB}\|}.$$

## Hint

The area of the parallelogram spanned by $\overrightarrow{AP}$ and $\overrightarrow{AB}$ equals base times height.

## Solution

The parallelogram spanned by $\overrightarrow{AP}$ and $\overrightarrow{AB}$ has area $\|\overrightarrow{AP} \times \overrightarrow{AB}\|$. Taking $\overrightarrow{AB}$ as the base, the area also equals $\|\overrightarrow{AB}\|$ times the height, and the height is precisely the distance $d$ from $P$ to the line through $A$ and $B$. Equating the two expressions gives
$$d = \frac{\|\overrightarrow{AP} \times \overrightarrow{AB}\|}{\|\overrightarrow{AB}\|}.$$
