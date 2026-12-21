---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 4
question_label: "4"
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

Derive Equation (19) for the nonharvest vector $x$ corresponding to the optimal sustainable harvesting policy described in Theorem 10.8.2.

## Hint

Combine Equations (13) and (16), which give $x_k = \cdots = x_n = 0$ and $x_i = g_1x_1/g_i$, with the constraint $x_1 + \cdots + x_n = s$, then use Equation (17) for $x_1$.

## Solution

Equations (13) and (16) of the text give, for a harvest of class $k$,
$$x_k = x_{k+1} = \cdots = x_n = 0, \qquad x_i = \frac{g_1x_1}{g_i} \text{ for } i = 2, 3, \ldots, k-1.$$
Substituting into $x_1 + x_2 + \cdots + x_n = s$ (Equation (1)) gives
$$x_1\left(1 + \frac{g_1}{g_2} + \frac{g_1}{g_3} + \cdots + \frac{g_1}{g_{k-1}}\right) = s,$$
which is Equation (17),
$$x_1 = \frac{s}{1 + g_1/g_2 + g_1/g_3 + \cdots + g_1/g_{k-1}}.$$
Multiply numerator and denominator by $1/g_1$:
$$x_1 = \frac{s/g_1}{1/g_1 + 1/g_2 + \cdots + 1/g_{k-1}}.$$
Writing $D = 1/g_1 + 1/g_2 + \cdots + 1/g_{k-1}$, we obtain
$$x_1 = \frac{s}{D}\cdot\frac{1}{g_1}, \qquad x_i = \frac{g_1x_1}{g_i} = \frac{s}{D}\cdot\frac{1}{g_i} \text{ for } i = 2, \ldots, k-1,$$
and $x_i = 0$ for $i \ge k$. In one vector,
$$x = \frac{s}{1/g_1 + 1/g_2 + \cdots + 1/g_{k-1}} \begin{bmatrix} 1/g_1 \\ 1/g_2 \\ \vdots \\ 1/g_{k-1} \\ 0 \\ \vdots \\ 0 \end{bmatrix},$$
which is Equation (19). The check is that the total is $\frac{s}{D}\left(\frac{1}{g_1} + \cdots + \frac{1}{g_{k-1}}\right) = s$ trees.
