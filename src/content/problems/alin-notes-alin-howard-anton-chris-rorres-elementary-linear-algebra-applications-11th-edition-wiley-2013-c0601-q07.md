---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 608 / book p. 594)"
rubric_files: []
references:
  - kind: example
    label: "Example 1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 607
    excerpt: "Growth parameters $g_1 = .28$, $g_2 = .31$, $g_3 = .25$, $g_4 = .23$, $g_5 = .37$, prices $p_2 = \\$50$, $p_3 = \\$100$, $p_4 = \\$150$, $p_5 = \\$200$, $p_6 = \\$250$, with $Yld_2 = 14.0s$, $Yld_3 = 14.7s$, $Yld_4 = 13.9s$, $Yld_5 = 13.2s$, $Yld_6 = 14.0s$ (values rounded as printed)."
has_diagram: false
---

## Problem

In Example 1, to what level must the price of trees in the fifth class rise so that the fifth class is the one to harvest completely in order to attain the optimal sustainable yield?

## Hint

$Yld_5 = p_5s/(1/g_1 + 1/g_2 + 1/g_3 + 1/g_4)$ grows linearly with $p_5$. Find the largest of the other yields and solve $Yld_5 >$ that value for $p_5$.

## Solution

From Example 1, $g_1 = .28$, $g_2 = .31$, $g_3 = .25$, $g_4 = .23$, and the other yields are
$$Yld_2 = 14.00s, \quad Yld_3 = 14.71s, \quad Yld_4 = 13.89s, \quad Yld_6 = 14.01s,$$
where $s$ is the total number of trees. The largest competitor is $Yld_3 = \frac{868}{59}s \approx 14.7119s$.

For the fifth class,
$$Yld_5 = \frac{p_5s}{\frac{100}{28} + \frac{100}{31} + 4 + \frac{100}{23}} = \frac{p_5s}{15.1451\ldots} = \frac{4991\,p_5s}{75589}.$$
The fifth class is optimal exactly when $Yld_5 > Yld_3$, that is,
$$p_5 > \frac{868}{59} \cdot \frac{75589}{4991} \approx 222.81.$$
So the price of a fifth-class tree must rise above about \$222.81 (from \$200), that is, to at least \$223 if prices are whole dollars.
