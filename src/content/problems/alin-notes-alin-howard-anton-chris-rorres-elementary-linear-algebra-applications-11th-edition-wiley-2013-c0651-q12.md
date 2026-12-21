---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 653 / book p. 639)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
references:
  - kind: figure
    label: "Figure 10.12.15"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 646
    excerpt: "Figure 10.12.15 shows the unit square region $S_0$ ... The set $S_1$ in the figure is the result of mapping $S_0$ with each of the eight similitudes $T_i$ ($i = 1, 2, \\ldots , 8$) in (8) that determine the Sierpinski carpet. It consists of eight square regions, each of side length $1/3$, surrounding an empty middle square."
has_diagram: false
---

## Problem

Compute the areas of the sets $S_0$, $S_1$, $S_2$, $S_3$, and $S_4$ in Figure 10.12.15.

## Hint

$S_{k+1}$ is obtained from $S_k$ by keeping eight of the nine squares: each square of $S_k$ becomes eight squares of one third the side.

## Solution

$S_0$ is the unit square, of area $1$. Passing from $S_k$ to $S_{k+1}$ replaces each square by $8$ squares of one third the side length, so the total area is multiplied by
$$8\left(\frac{1}{3}\right)^{2}=\frac{8}{9}.$$
Hence
$$\operatorname{area}(S_k)=\left(\frac{8}{9}\right)^{k},$$
that is
$$\operatorname{area}(S_0)=1,\quad \operatorname{area}(S_1)=\frac{8}{9}\approx 0.888,\quad \operatorname{area}(S_2)=\left(\frac{8}{9}\right)^{2}\approx 0.790,$$
$$\operatorname{area}(S_3)=\left(\frac{8}{9}\right)^{3}\approx 0.702,\quad \operatorname{area}(S_4)=\left(\frac{8}{9}\right)^{4}\approx 0.624.$$
The areas form the geometric sequence $1, \frac{8}{9}, \left(\frac{8}{9}\right)^{2}, \left(\frac{8}{9}\right)^{3}, \left(\frac{8}{9}\right)^{4}$.
The areas tend to $0$, while the Sierpinski carpet has Hausdorff dimension $\ln 8/\ln 3\approx 1.893$.

## Rubric Notes

Official answer key: area of $S_0=1$, area of $S_1=8/9=0.888\ldots$, area of $S_2=(8/9)^{2}=0.790\ldots$, area of $S_3=(8/9)^{3}=0.702\ldots$, area of $S_4=(8/9)^{4}=0.624\ldots$
