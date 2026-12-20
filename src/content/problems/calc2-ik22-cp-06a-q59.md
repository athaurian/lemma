---
id: "calc2-ik22-cp-06a-q59"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 59
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q59.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial s}$ dan $\frac{\partial z}{\partial t}$

$$z = e^{r}\cos\theta, \quad r = st, \quad \theta = \sqrt{s^{2}+t^{2}}$$

## Hint

$\frac{\partial\theta}{\partial s} = \frac{s}{\sqrt{s^{2}+t^{2}}}$ and $\frac{\partial r}{\partial s} = t$.

## Solution

The partials of $z$ are $z_{r} = e^{r}\cos\theta$ and $z_{\theta} = -e^{r}\sin\theta$. With $r_{s} = t$, $r_{t} = s$, $\theta_{s} = \frac{s}{\sqrt{s^{2}+t^{2}}}$ and $\theta_{t} = \frac{t}{\sqrt{s^{2}+t^{2}}}$:

$$\frac{\partial z}{\partial s} = e^{r}\left(t\cos\theta - \frac{s\sin\theta}{\sqrt{s^{2}+t^{2}}}\right),$$

$$\frac{\partial z}{\partial t} = e^{r}\left(s\cos\theta - \frac{t\sin\theta}{\sqrt{s^{2}+t^{2}}}\right).$$
