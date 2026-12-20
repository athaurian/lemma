---
id: "calc2-ik22-cp-02-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 34
question_label: "14"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q34.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{0} ze^{2z}\,dz$$

## Hint

Integrate by parts with $u = z$.

## Solution

Integrate by parts with $u = z$ and $dv = e^{2z}dz$:

$$\int z e^{2z}\,dz = \frac{z}{2}e^{2z} - \frac{1}{4}e^{2z} = e^{2z}\left(\frac{z}{2} - \frac{1}{4}\right) + C.$$

Then

$$\int_{-\infty}^{0} ze^{2z}\,dz = \left[e^{2z}\left(\frac{z}{2} - \frac{1}{4}\right)\right]_{-\infty}^{0} = -\frac{1}{4} - 0 = -\frac{1}{4},$$

because $e^{2z}\left(\frac{z}{2} - \frac{1}{4}\right) \to 0$ as $z \to -\infty$. The integral converges to $-\frac{1}{4}$.
