---
id: "calc2-uas-2025-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

4. Diberikan fungsi peubah banyak sebagai berikut.

$$f(x, y) = \frac{y^2 - 4}{xy - 2x}$$

(a) Tentukan $\lim_{(x,y)\to(2,2)} f(x, y)$ bila ada.

(b) Jelaskan apakah $f$ kontinu di $(2, 2)$ atau tidak.

## Hint

Factor the numerator and the denominator, then compare the limit value with the function value at the point.

## Solution

(a) Factor:
$$f(x, y) = \frac{(y-2)(y+2)}{x(y-2)} = \frac{y+2}{x} \quad (y \neq 2).$$
As $(x, y) \to (2, 2)$ along points of the domain, $\frac{y+2}{x} \to \frac{4}{2} = 2$, independently of the approach path. Hence the limit exists and equals $2$.

(b) $f$ is not continuous at $(2, 2)$, because $f(2, 2)$ is not defined: the denominator $xy - 2x$ equals zero at $(2,2)$. Continuity would require $f(2,2)$ to exist and to equal the limit. The discontinuity is removable, since defining $f(2,2) = 2$ would make $f$ continuous there.