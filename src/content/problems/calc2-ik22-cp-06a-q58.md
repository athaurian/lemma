---
id: "calc2-ik22-cp-06a-q58"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 58
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q58.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial s}$ dan $\frac{\partial z}{\partial t}$

$$z = e^{x+2y}, \quad x = \frac{s}{t}, \quad y = \frac{t}{s}$$

## Hint

$\frac{\partial}{\partial s}(x+2y) = \frac{1}{t} - \frac{2t}{s^{2}}$.

## Solution

By the chain rule,

$$\frac{\partial z}{\partial s} = e^{x+2y}\left(\frac{\partial x}{\partial s} + 2\frac{\partial y}{\partial s}\right) = e^{x+2y}\left(\frac{1}{t} - \frac{2t}{s^{2}}\right),$$

$$\frac{\partial z}{\partial t} = e^{x+2y}\left(\frac{\partial x}{\partial t} + 2\frac{\partial y}{\partial t}\right) = e^{x+2y}\left(-\frac{s}{t^{2}} + \frac{2}{s}\right).$$
