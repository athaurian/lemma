---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 608 / book p. 594)"
rubric_files: []
references:
  - kind: example
    label: "Example 1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 607
    excerpt: "Growth parameters $g_1 = .28$, $g_2 = .31$, $g_3 = .25$, $g_4 = .23$, $g_5 = .37$ and prices $p_2 = \\$50$, $p_3 = \\$100$, $p_4 = \\$150$, $p_5 = \\$200$, $p_6 = \\$250$."
has_diagram: false
---

## Problem

In Example 1, what must the ratio of the prices $p_2:p_3:p_4:p_5:p_6$ be in order that the yields $Yld_k$, $k = 2, 3, 4, 5, 6$, all be the same? (In this case, any sustainable harvesting policy will produce the same optimal sustainable yield.)

## Hint

$Yld_k = p_k/D_k$ with $D_k = 1/g_1 + \cdots + 1/g_{k-1}$. Equal yields for every $k$ force $p_k$ to be proportional to $D_k$.

## Solution

Write $D_k = 1/g_1 + \cdots + 1/g_{k-1}$, so that $Yld_k = p_ks/D_k$. All five yields coincide exactly when $p_k/D_k$ is the same constant for $k = 2, \ldots, 6$, that is, when
$$p_2:p_3:p_4:p_5:p_6 = D_2:D_3:D_4:D_5:D_6.$$
With $g_1 = .28$, $g_2 = .31$, $g_3 = .25$, $g_4 = .23$, $g_5 = .37$,
$$D_2 = \frac{25}{7}, \quad D_3 = \frac{1475}{217}, \quad D_4 = \frac{2343}{217}, \quad D_5 = \frac{75589}{4991}, \quad D_6 = \frac{3295893}{184667}.$$
So the required ratio is
$$p_2:p_3:p_4:p_5:p_6 = \frac{25}{7} : \frac{1475}{217} : \frac{2343}{217} : \frac{75589}{4991} : \frac{3295893}{184667} \approx 1 : 1.903 : 3.023 : 4.241 : 4.997.$$
For example, multiplying all prices by about \$0.28 (the value $p_2 = 7$ when the first entry is scaled to $7$), the ratio is approximately $7 : 13.32 : 21.16 : 29.68 : 34.98$.
