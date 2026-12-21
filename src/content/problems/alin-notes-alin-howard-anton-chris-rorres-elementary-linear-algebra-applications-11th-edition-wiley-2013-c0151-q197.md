---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q197.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

8. Consider the points $P(-3, 1, 0, 6)$, $Q(0, 5, 1, 2)$, and $R(-4, 1, 4, 0)$. Find the point $S$ in $\mathbb{R}^4$ whose third component is $6$ and such that $\overrightarrow{PQ}$ is parallel to $\overrightarrow{RS}$.

## Hint

Write $S = (s_1, s_2, 6, s_4)$ and solve $\overrightarrow{RS} = k\overrightarrow{PQ}$.

## Solution

$\overrightarrow{PQ} = (3, 4, 1, -4)$ and $\overrightarrow{RS} = (s_1 + 4, s_2 - 1, 2, s_4)$. Parallelism gives

$$(s_1 + 4, s_2 - 1, 2, s_4) = k(3, 4, 1, -4).$$

The third component gives $k = 2$, so $s_1 + 4 = 6$, $s_2 - 1 = 8$, $s_4 = -8$: $s_1 = 2$, $s_2 = 9$, $s_4 = -8$. Thus $S = (2, 9, 6, -8)$.
