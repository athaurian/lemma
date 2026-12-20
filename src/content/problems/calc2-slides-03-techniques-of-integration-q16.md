---
id: "calc2-slides-03-techniques-of-integration-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 16
question_label: "Example 2 (Section 7.4)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int x\sqrt[3]{x-4}\,dx$.

## Hint

Eliminate the cube root with $u=\sqrt[3]{x-4}$. Then $x=u^{3}+4$ and $dx=3u^{2}\,du$.

## Solution

Let $u=\sqrt[3]{x-4}$, so $u^{3}=x-4$, $x=u^{3}+4$, and $dx=3u^{2}\,du$. Then

$$\int x\sqrt[3]{x-4}\,dx=\int (u^{3}+4)u(3u^{2}\,du)=3\int (u^{6}+4u^{3})\,du=3\left(\frac{u^{7}}{7}+u^{4}\right)+C,$$

so

$$\int x\sqrt[3]{x-4}\,dx=\frac{3}{7}(x-4)^{7/3}+3(x-4)^{4/3}+C.$$