---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 12
question_label: "Contoh 2: proyeksi ortogonal"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the Hasil Kali Titik deck with the full answer printed on the slide. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $\mathbf{u} = (1, 0, 0)$ dan $\mathbf{v} = (1, 1, 0)$. Tentukan: komponen $\mathbf{u}$ sepanjang $\mathbf{v}$ (proyeksi ortogonal $\mathbf{u}$ pada $\mathbf{v}$), dan komponen $\mathbf{u}$ tegak lurus $\mathbf{v}$.

## Hint

Use $\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \dfrac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{v}|^2}\,\mathbf{v}$ for the parallel component, then subtract it from $\mathbf{u}$ for the perpendicular component.

## Solution

First compute the two quantities used by the formula:
$$\mathbf{u}\cdot\mathbf{v} = 1\cdot 1 + 0\cdot 1 + 0\cdot 0 = 1, \qquad |\mathbf{v}|^2 = 1^2 + 1^2 + 0^2 = 2.$$

The component of $\mathbf{u}$ along $\mathbf{v}$ is
$$\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{v}}{|\mathbf{v}|^2}\,\mathbf{v} = \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, \frac{1}{2}, 0\right).$$

The component of $\mathbf{u}$ perpendicular to $\mathbf{v}$ is
$$\mathbf{u} - \operatorname{proj}_{\mathbf{v}}\mathbf{u} = (1, 0, 0) - \left(\frac{1}{2}, \frac{1}{2}, 0\right) = \left(\frac{1}{2}, -\frac{1}{2}, 0\right).$$

Check: $\left(\frac{1}{2}, -\frac{1}{2}, 0\right)\cdot(1, 1, 0) = 0$, so the second component is indeed perpendicular to $\mathbf{v}$, and the two components add back to $\mathbf{u}$.
