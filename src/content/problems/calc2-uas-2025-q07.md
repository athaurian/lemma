---
id: "calc2-uas-2025-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

7. Hitung integral lipat berikut ini dengan ketentuan:

$$\int_0^2 \int_1^3 \int_4^5 xyz \, dz \, dx \, dy$$

(a) Evaluasi sesuai integral yang diberikan.

(b) Evaluasi integral dengan urutan integrasi $dy \, dz \, dx$.

(c) Tentukan kesimpulan berdasarkan jawaban Anda pada (a) dan (b).

## Hint

The bounds describe a rectangular box. Integrate one variable at a time, then read the same box again in the new order.

## Solution

(a) The innermost order is $dz$ with bounds $4$ to $5$, then $dx$ with bounds $1$ to $3$, then $dy$ with bounds $0$ to $2$:
$$\int_0^2 \int_1^3 \int_4^5 xyz \, dz \, dx \, dy = \left(\int_0^2 y\, dy\right)\left(\int_1^3 x\, dx\right)\left(\int_4^5 z\, dz\right) = 2 \cdot 4 \cdot \frac{9}{2} = 36.$$

(b) The bounds describe the box $1 \le x \le 3$, $0 \le y \le 2$, $4 \le z \le 5$. In the order $dy \, dz \, dx$:
$$\int_1^3 \int_4^5 \int_0^2 xyz \, dy \, dz \, dx = \left(\int_1^3 x\, dx\right)\left(\int_4^5 z\, dz\right)\left(\int_0^2 y\, dy\right) = 4 \cdot \frac{9}{2} \cdot 2 = 36.$$

(c) Both orders give the same value, $36$. This is expected: the region is the rectangular box $[1,3] \times [0,2] \times [4,5]$ and the integrand is continuous, so by Fubini's theorem the iterated integral does not depend on the order of integration.