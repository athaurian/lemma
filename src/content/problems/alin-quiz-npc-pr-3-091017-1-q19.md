---
id: "alin-quiz-npc-pr-3-091017-1-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 19
question_label: "C.5"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
correct_choice:
  - "proj_v u = (13/9, 0, 13/9, 52/9)"
  - "u - proj_v u = (5/9, 8, -13/9, 2/9)"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

5. [5] Diberikan 2 buah vektor di $\mathbb{R}^{4}$, i.e. $u = (2, 8, 0, 6)$ dan $v = (1, 0, 1, 4)$. Carilah komponen vektor $u$ sepanjang $v$ (proyeksi ortogonal $u$ pada $v$) dan komponen vektor $u$ yang ortogonal dengan $v$.

## Hint

Use $\operatorname{proj}_v u = \frac{u \cdot v}{v \cdot v} v$ and subtract it from $u$ for the orthogonal component.

## Solution

Compute

$$u \cdot v = 2(1) + 8(0) + 0(1) + 6(4) = 26, \qquad v \cdot v = 1^2 + 0^2 + 1^2 + 4^2 = 18.$$

The component of $u$ along $v$ is

$$\operatorname{proj}_v u = \frac{u \cdot v}{v \cdot v} v = \frac{26}{18}(1, 0, 1, 4) = \frac{13}{9}(1, 0, 1, 4) = \left(\frac{13}{9}, 0, \frac{13}{9}, \frac{52}{9}\right).$$

The component orthogonal to $v$ is

$$u - \operatorname{proj}_v u = \left(2 - \frac{13}{9}, 8, -\frac{13}{9}, 6 - \frac{52}{9}\right) = \left(\frac{5}{9}, 8, -\frac{13}{9}, \frac{2}{9}\right).$$

Check: $\left(\frac{5}{9}, 8, -\frac{13}{9}, \frac{2}{9}\right) \cdot (1,0,1,4) = \frac{5}{9} - \frac{13}{9} + \frac{8}{9} = 0$, and the two components add up to $u$.
