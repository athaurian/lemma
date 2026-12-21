---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

23. Show that in 3-space the distance $d$ from a point $P$ to the line $L$ through points $A$ and $B$ can be expressed as

$$d = \frac{\lVert\overrightarrow{AP}\times\overrightarrow{AB}\rVert}{\lVert\overrightarrow{AB}\rVert}$$

## Hint

The area of the parallelogram spanned by $\overrightarrow{AP}$ and $\overrightarrow{AB}$ equals base times height.

## Solution

Let $\theta$ be the angle between $\overrightarrow{AP}$ and $\overrightarrow{AB}$. The distance from $P$ to $L$ is the component of $\overrightarrow{AP}$ perpendicular to $\overrightarrow{AB}$:

$$d = \lVert\overrightarrow{AP}\rVert\sin\theta.$$

Since $\lVert\overrightarrow{AP}\times\overrightarrow{AB}\rVert = \lVert\overrightarrow{AP}\rVert\lVert\overrightarrow{AB}\rVert\sin\theta$, dividing by $\lVert\overrightarrow{AB}\rVert$ gives

$$d = \frac{\lVert\overrightarrow{AP}\times\overrightarrow{AB}\rVert}{\lVert\overrightarrow{AB}\rVert}.$$

Geometrically, the parallelogram spanned by $\overrightarrow{AP}$ and $\overrightarrow{AB}$ has area equal to (base $\lVert\overrightarrow{AB}\rVert$)(height $d$).
