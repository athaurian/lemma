---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

5. Let $A$, $B$, and $C$ be three distinct noncollinear points in 3-space. Describe the set of all points $P$ that satisfy the vector equation $\overrightarrow{AP}\cdot(\overrightarrow{AB}\times\overrightarrow{AC}) = 0$.

## Hint

$\overrightarrow{AB}\times\overrightarrow{AC}$ is normal to the plane through $A$, $B$, $C$.

## Solution

The vector $\mathbf{n} = \overrightarrow{AB}\times\overrightarrow{AC}$ is nonzero (the points are noncollinear) and is normal to the plane through $A$, $B$, and $C$. The condition $\overrightarrow{AP}\cdot\mathbf{n} = 0$ says that $\overrightarrow{AP}$ is orthogonal to $\mathbf{n}$, that is, $P$ lies in the plane through $A$ with normal $\mathbf{n}$. So the set is exactly the plane determined by the three points $A$, $B$, $C$.
