---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 608 / book p. 594)"
rubric_files: []
has_diagram: false
---

## Problem

A certain forest is divided into three height classes and has a growth matrix between harvests given by
$$G = \begin{bmatrix} 1/2 & 0 & 0 \\ 1/2 & 1/3 & 0 \\ 0 & 2/3 & 1 \end{bmatrix}.$$
If the price of trees in the second class is \$30 and the price of trees in the third class is \$50, which class should be completely harvested to attain the optimal sustainable yield? What is the optimal yield if there are 1000 trees in the forest?

## Hint

For a harvest of class $k$, Theorem 10.8.2 gives $Yld_k = p_ks/(1/g_1 + \cdots + 1/g_{k-1})$. Read $g_1, g_2$ off the growth matrix and compare $Yld_2$ with $Yld_3$.

## Solution

The growth matrix has the form (2) with $g_1 = 1/2$ and $g_2 = 1/3$, and $n = 3$ classes. The prices are $p_2 = 30$ and $p_3 = 50$, and $s = 1000$.

By Equation (18),
$$Yld_2 = \frac{p_2s}{1/g_1} = \frac{30 \cdot 1000}{2} = 15000,$$
$$Yld_3 = \frac{p_3s}{1/g_1 + 1/g_2} = \frac{50 \cdot 1000}{2 + 3} = 10000.$$
Since $Yld_2 > Yld_3$, the second class should be completely harvested. The optimal sustainable yield is \$15,000.
