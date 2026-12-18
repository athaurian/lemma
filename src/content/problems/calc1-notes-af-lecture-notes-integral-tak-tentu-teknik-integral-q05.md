---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q05"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 5
question_label: "Contoh 2 (p. 8)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q05.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \tan x\,dx$$

## Hint

Write $\tan x = \dfrac{\sin x}{\cos x}$ and substitute $u = \cos x$.

## Solution

Write $\tan x = \dfrac{\sin x}{\cos x}$ and let $u = \cos x$, $du = -\sin x\,dx$:

$$\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx = -\int \frac{du}{u} = -\ln|u| + C = \boxed{-\ln|\cos x| + C}.$$

Since $-\ln|\cos x| = \ln|\sec x|$, the answer is also commonly written $\ln|\sec x| + C$. Indeed, $\dfrac{d}{dx}\left(-\ln|\cos x|\right) = -\dfrac{-\sin x}{\cos x} = \tan x$, which is the integrand.
