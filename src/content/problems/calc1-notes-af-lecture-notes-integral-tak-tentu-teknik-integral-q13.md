---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q13"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 13
question_label: "Latihan 5 (p. 10)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q13.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{\sec^3 x + e^{\sin x}}{\sec x}\,dx$$

## Hint

Divide each term by $\sec x$ first: $\dfrac{\sec^3 x}{\sec x} = \sec^2 x$ and $\dfrac{1}{\sec x} = \cos x$.

## Solution

Divide term by term:

$$\frac{\sec^3 x + e^{\sin x}}{\sec x} = \sec^2 x + e^{\sin x}\cos x.$$

Both terms are immediate:

$$\int \sec^2 x\,dx = \tan x, \qquad \int e^{\sin x}\cos x\,dx = e^{\sin x},$$

using $u = \sin x$, $du = \cos x\,dx$, for the second term. Hence

$$\int \frac{\sec^3 x + e^{\sin x}}{\sec x}\,dx = \boxed{\tan x + e^{\sin x} + C}.$$
