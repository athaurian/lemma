---
id: "calc2-uas-2025-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

1. Diketahui persamaan lingkaran dengan jari-jari $r$ adalah $x^2 + y^2 = r^2$.

(a) Representasikan persamaan lingkaran tersebut dalam bentuk persamaan parametrik.

(b) Gunakan persamaan parametrik yang sudah diperoleh dalam soal (a) untuk mencari rumus umum keliling lingkaran.

## Hint

Parametrize the circle with sine and cosine, then apply the arc length formula to that parametrization.

## Solution

(a) Take $x = r\cos t$ and $y = r\sin t$ with $0 \le t \le 2\pi$. Then $x^2 + y^2 = r^2(\cos^2 t + \sin^2 t) = r^2$, so this parametrization traces the whole circle of radius $r$.

(b) The arc length of a parametric curve is
$$L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\, dt.$$
Here $dx/dt = -r\sin t$ and $dy/dt = r\cos t$, so the integrand is $\sqrt{r^2\sin^2 t + r^2\cos^2 t} = r$. Hence
$$L = \int_0^{2\pi} r\, dt = 2\pi r,$$
the usual circumference formula.