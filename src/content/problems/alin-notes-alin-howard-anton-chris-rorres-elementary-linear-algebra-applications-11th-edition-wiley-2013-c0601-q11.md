---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 6
question_label: "6"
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
has_diagram: false
---

## Problem

If all the growth parameters $g_1, g_2, \ldots, g_{n-1}$ in the growth matrix $G$ are equal, what should the ratio of the prices $p_2:p_3:\ldots:p_n$ be in order that any sustainable harvesting policy be an optimal sustainable harvesting policy? (See Exercise 6.)

## Hint

With $g_i = g$ for every $i$, the denominators in $Yld_k = p_ks/(1/g_1 + \cdots + 1/g_{k-1})$ are all multiples of $1/g$.

## Solution

Set $g_i = g$ for $i = 1, \ldots, n-1$. Then
$$Yld_k = \frac{p_ks}{1/g_1 + \cdots + 1/g_{k-1}} = \frac{p_ks}{(k-1)/g} = \frac{g\,p_ks}{k-1}, \qquad k = 2, \ldots, n.$$
Every sustainable harvesting policy is optimal exactly when all $Yld_k$ are equal, which happens exactly when
$$\frac{p_k}{k-1} \text{ is independent of } k,$$
that is, when $p_k$ is proportional to $k - 1$. Therefore the required ratio is
$$p_2:p_3:\ldots:p_n = 1:2:3:\ldots:(n-1).$$
