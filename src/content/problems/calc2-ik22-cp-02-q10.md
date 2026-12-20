---
id: "calc2-ik22-cp-02-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{\theta \to \frac{\pi}{2}} \frac{1 - \sin(\theta)}{1 + \cos(2\theta)}$$

## Hint

Use $1 + \cos(2\theta) = 2\cos^{2}(\theta)$ and $\cos^{2}(\theta) = 1 - \sin^{2}(\theta)$.

## Solution

Use $1 + \cos(2\theta) = 2\cos^{2}(\theta)$ and $\cos^{2}(\theta) = (1-\sin\theta)(1+\sin\theta)$:

$$\frac{1 - \sin(\theta)}{1 + \cos(2\theta)} = \frac{1 - \sin(\theta)}{2\cos^{2}(\theta)} = \frac{1 - \sin(\theta)}{2(1-\sin(\theta))(1+\sin(\theta))} = \frac{1}{2(1+\sin(\theta))}$$

for $\theta$ near $\frac{\pi}{2}$ with $\sin\theta \neq 1$. Therefore

$$\lim_{\theta \to \frac{\pi}{2}} \frac{1 - \sin(\theta)}{1 + \cos(2\theta)} = \frac{1}{2(1+1)} = \frac{1}{4}.$$
