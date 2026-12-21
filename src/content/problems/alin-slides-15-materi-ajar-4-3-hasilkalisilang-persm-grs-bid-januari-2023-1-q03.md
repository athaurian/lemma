---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 3
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 5) from the Persamaan Garis slides. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
  - "The slide figure shows l through A parallel to the vector from B to C, and the printed formula uses the slope (c2 - b2)/(c1 - b1) with the point A."
  - "The slide prints y = (2/3)x - 7/3, but y - 3 = (2/3)(x - 1) gives y = (2/3)x + 7/3. The printed line does not pass through A, so the solution keeps the correct value."
---

## Problem

Diberikan $A(1,3)$, $B(3,1)$, dan $C(6,3)$, tentukan persamaan garis $l$.

## Hint

Line $l$ passes through $A$ and is parallel to $\overrightarrow{BC}$, so its slope is the two-point slope of $B$ and $C$. Then use $y-y_1 = m(x-x_1)$ with the point $A$.

## Solution

The slope of the line through $B(3,1)$ and $C(6,3)$ is
$$m = \frac{c_2 - b_2}{c_1 - b_1} = \frac{3 - 1}{6 - 3} = \frac{2}{3}.$$
Since $l$ passes through $A(1,3)$ with this slope,
$$y - 3 = \frac{2}{3}(x - 1),$$
so
$$y = \frac{2}{3}x - \frac{2}{3} + 3 = \frac{2}{3}x + \frac{7}{3}.$$

Check with $A$: $\frac{2}{3}(1) + \frac{7}{3} = 3$, as required. The points $B$ and $C$ fix only the direction of $l$, they are not on $l$.

The slide prints $y = \frac{2}{3}x - \frac{7}{3}$, which is a sign slip: that line gives $-\frac{5}{3}$ at $x = 1$, not $3$.
