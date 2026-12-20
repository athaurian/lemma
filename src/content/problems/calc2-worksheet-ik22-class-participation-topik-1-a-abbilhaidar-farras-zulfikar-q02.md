---
id: "calc2-worksheet-ik22-class-participation-topik-1-a-abbilhaidar-farras-zulfikar-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Calculus 2 - ik22 class-participation-topik-1-a-abbilhaidar-farras-zulfikar"
paper_slug: "calc2-worksheet-ik22-class-participation-topik-1-a-abbilhaidar-farras-zulfikar"
question_number: 2
question_label: "15"
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-worksheet-ik22-class-participation-topik-1-a-abbilhaidar-farras-zulfikar-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/Class Participation Topik 1 A - Abbilhaidar Farras Zulfikar.jpeg (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten student worksheet: the single page holds both problem statements and the student's worked solutions."
  - "No academic year or term is printed on the page, so both are Unknown."
  - "The page numbers both exercises 15, one under Soal Turunan and one under Soal Integral."
---

## Problem

Soal Integral

15\.

$$\int \frac{x \sin\sqrt{x^{2}+4}}{\sqrt{x^{2}+4}} \, dx$$

## Hint

The factor $\frac{x}{\sqrt{x^{2}+4}}$ is exactly the derivative of $\sqrt{x^{2}+4}$, so the substitution $u = \sqrt{x^{2}+4}$ reduces the integral to a basic trigonometric one.

## Solution

Let $u = \sqrt{x^{2}+4}$. Then

$$du = \frac{x}{\sqrt{x^{2}+4}}\,dx.$$

Substituting,

$$\int \frac{x \sin\sqrt{x^{2}+4}}{\sqrt{x^{2}+4}}\,dx = \int \sin u \, du = -\cos u + C = -\cos\sqrt{x^{2}+4} + C.$$