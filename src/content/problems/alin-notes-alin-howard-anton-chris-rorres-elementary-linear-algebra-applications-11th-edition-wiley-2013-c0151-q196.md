---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q196.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

7. Consider the points $P(3, -1, 4)$, $Q(6, 0, 2)$, and $R(5, 1, 1)$. Find the point $S$ in $\mathbb{R}^3$ whose first component is $-1$ and such that $\overrightarrow{PQ}$ is parallel to $\overrightarrow{RS}$.

## Hint

Compute $\overrightarrow{PQ}$, write $S = (-1, s_2, s_3)$, and set $\overrightarrow{RS} = k\overrightarrow{PQ}$.

## Solution

$\overrightarrow{PQ} = (3, 1, -2)$ and $\overrightarrow{RS} = (-6, s_2 - 1, s_3 - 1)$. Parallelism gives

$$(-6, s_2 - 1, s_3 - 1) = k(3, 1, -2).$$

From the first component $k = -2$, so $s_2 - 1 = -2$ and $s_3 - 1 = 4$, giving $s_2 = -1$ and $s_3 = 5$. Thus $S = (-1, -1, 5)$.
