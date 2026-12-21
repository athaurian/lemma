---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 6
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise (Latihan 6) from the Persamaan Garis slides. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
  - "The printed answer uses P1(2,4,-1) and z = -1 + 6t although the problem states P1(2,4,1). It also prints the intersection (13/6, 20/6, 1/6), whose z-coordinate is not 0, so it is not on the xy-plane."
  - "The solution follows the points as stated in the problem."
---

## Problem

Carilah persamaan parametrik untuk garis $l$ yang melewati titik $P_1(2, 4, 1)$ dan titik $P_2(3, 0, 7)$.

Di titik manakah garis $l$ memotong bidang-$xy$?

## Hint

The direction vector is $P_2 - P_1$, and the line is $P_1 + t(P_2 - P_1)$. The $xy$-plane is the set of points with $z = 0$.

## Solution

The direction of $l$ is
$$\mathbf{v} = \overrightarrow{P_1P_2} = (3 - 2,\ 0 - 4,\ 7 - 1) = (1, -4, 6).$$
With $P_1(2,4,1)$ on the line,
$$x = 2 + t, \qquad y = 4 - 4t, \qquad z = 1 + 6t, \qquad -\infty < t < \infty.$$

The line meets the $xy$-plane when $z = 0$:
$$1 + 6t = 0 \quad\Longrightarrow\quad t = -\frac{1}{6}.$$
Substituting back,
$$(x, y, z) = \left(2 - \frac{1}{6},\ 4 + \frac{4}{6},\ 0\right) = \left(\frac{11}{6}, \frac{14}{3}, 0\right).$$

So $l$ meets the $xy$-plane at $\left(\frac{11}{6}, \frac{14}{3}, 0\right)$.

The slide's printed answer instead takes $P_1(2,4,-1)$, which is not the point stated in the problem, and prints $z = \frac{1}{6}$ at the intersection although the intersection with the $xy$-plane has $z = 0$.
