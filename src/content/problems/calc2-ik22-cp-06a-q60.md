---
id: "calc2-ik22-cp-06a-q60"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 60
question_label: "10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q60.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial s}$ dan $\frac{\partial z}{\partial t}$

$$z = \tan\left(\frac{u}{v}\right), \quad u = 2s+3t, \quad v = 3s-2t$$

## Hint

Use $\frac{d}{dx}\tan x = \sec^{2}x$ and the quotient rule for $u/v$.

## Solution

Let $q = u/v$. Then $z = \tan q$ and $z_{q} = \sec^{2}q$. The quotient rule gives

$$\frac{\partial q}{\partial s} = \frac{2v - 3u}{v^{2}}, \quad \frac{\partial q}{\partial t} = \frac{3v + 2u}{v^{2}}.$$

Hence

$$\frac{\partial z}{\partial s} = \sec^{2}\left(\frac{u}{v}\right)\frac{2v-3u}{v^{2}},$$

$$\frac{\partial z}{\partial t} = \sec^{2}\left(\frac{u}{v}\right)\frac{3v+2u}{v^{2}}.$$
