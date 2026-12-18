---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q15"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 15
question_label: "Latihan 7 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q15.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int t\sec^2(t)\,dt$$

## Hint

Integrate by parts with $u = t$ and $dv = \sec^2 t\,dt$.

## Solution

Integrate by parts with $u = t$, $dv = \sec^2 t\,dt$, so $du = dt$ and $v = \tan t$:

$$\int t\sec^2 t\,dt = t\tan t - \int \tan t\,dt.$$

From the earlier example, $\int\tan t\,dt = \ln|\sec t| + C = -\ln|\cos t| + C$, hence

$$\int t\sec^2 t\,dt = \boxed{t\tan t + \ln|\cos t| + C}.$$

Indeed, $\dfrac{d}{dt}\left(t\tan t + \ln|\cos t|\right) = \tan t + t\sec^2 t - \tan t = t\sec^2 t$, which is the integrand.
