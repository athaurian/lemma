---
id: "calc2-uas-2025-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

8. Diberikan tetrahedron pada oktan pertama koordinat kartesius, yaitu $x \ge 0$, $y \ge 0$, $z \ge 0$, dan dibatasi bidang $3x + 4y + z - 12 = 0$. Hitunglah:

(a) volume tetrahedron;

(b) luas permukaan tetrahedron.

## Hint

The plane cuts the axes at its intercepts, which are the vertices. Use the pyramid volume formula and add the areas of the four triangular faces.

## Solution

The plane $3x + 4y + z = 12$ meets the axes at $A = (4,0,0)$, $B = (0,3,0)$, $C = (0,0,12)$, so the tetrahedron has these vertices together with the origin $O$.

(a) Volume:
$$V = \frac{1}{3} \cdot \left[\triangle OAB\right] \cdot 12 = \frac{1}{3} \cdot \frac{4 \cdot 3}{2} \cdot 12 = 24,$$
where the base $\triangle OAB$ lies in the $xy$-plane and the height is the intercept $12$. Equivalently, $V = \frac{1}{6}\left|4 \cdot 3 \cdot 12\right| = 24$.

(b) The faces in the coordinate planes have areas
$$\left[\triangle OAB\right] = 6, \qquad \left[\triangle OAC\right] = \frac{4 \cdot 12}{2} = 24, \qquad \left[\triangle OBC\right] = \frac{3 \cdot 12}{2} = 18.$$
For the slanted face $ABC$, take $\overrightarrow{AB} = (-4, 3, 0)$ and $\overrightarrow{AC} = (-4, 0, 12)$. Their cross product is $(36, 48, 12)$, with norm $12\sqrt{3^2 + 4^2 + 1^2} = 12\sqrt{26}$, so
$$\left[\triangle ABC\right] = \frac{1}{2} \cdot 12\sqrt{26} = 6\sqrt{26}.$$
Total surface area:
$$S = 6 + 24 + 18 + 6\sqrt{26} = 48 + 6\sqrt{26} \approx 78.594.$$