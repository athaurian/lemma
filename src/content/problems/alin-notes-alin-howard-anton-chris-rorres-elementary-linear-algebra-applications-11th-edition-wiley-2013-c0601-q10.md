---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 608 / book p. 594)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 10.8.2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 607
    excerpt: "The optimal sustainable yield is the largest value of $p_ks/(1/g_1 + 1/g_2 + \\cdots + 1/g_{k-1})$ for $k = 2, 3, \\ldots, n$. The corresponding value of $k$ is the number of the class that is completely harvested."
has_diagram: false
---

## Problem

For the optimal sustainable harvesting policy described in Theorem 10.8.2, how many trees are removed from the forest during each harvest?

## Hint

Use Equations (12) and (15): only class $k$ is harvested, and $y_k = g_1x_1 = g_2x_2 = \cdots = g_{k-1}x_{k-1}$.

## Solution

For the optimal policy, all trees of class $k$ are harvested and no trees of any other class are, so
$$y_2 = \cdots = y_{k-1} = y_{k+1} = \cdots = y_n = 0,$$
and the total number removed is $y_k$. Equation (8) gives $y_k = g_{k-1}x_{k-1}$, and Equation (15) gives
$$y_k = g_1x_1 = g_2x_2 = \cdots = g_{k-1}x_{k-1}.$$
From the nonharvest vector of Equation (19), $g_1x_1 = g_1 \cdot \frac{s}{D}\cdot\frac{1}{g_1} = \frac{s}{D}$ with $D = 1/g_1 + 1/g_2 + \cdots + 1/g_{k-1}$. Therefore
$$y_k = \frac{s}{1/g_1 + 1/g_2 + \cdots + 1/g_{k-1}}$$
trees are removed at each harvest, all of them from class $k$. This is consistent with the optimal yield: each removed tree of class $k$ is worth $p_k$, so the yield is $p_ky_k = Yld_k$.
